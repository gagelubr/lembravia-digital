import { supabase } from "@/integrations/supabase/client";

export type AppRole = "admin" | "customer";

export interface SessionProfile {
  id: string;
  full_name: string | null;
  email: string;
  phone: string | null;
  status: "active" | "inactive";
}

export interface SessionContext {
  userId: string;
  email: string;
  profile: SessionProfile;
  roles: AppRole[];
  isAdmin: boolean;
}

export type SessionResult =
  | { kind: "ok"; session: SessionContext }
  | { kind: "signed-out" }
  | { kind: "inactive" };

/** Reads the signed-in user, profile and roles. getUser() revalidates the token with the auth server. */
export async function loadSession(): Promise<SessionResult> {
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) return { kind: "signed-out" };
  const user = data.user;

  const [profileRes, rolesRes] = await Promise.all([
    supabase.from("profiles").select("id, full_name, email, phone, status").eq("id", user.id).maybeSingle(),
    supabase.from("user_roles").select("role").eq("user_id", user.id),
  ]);

  if (profileRes.error || !profileRes.data) return { kind: "signed-out" };
  if (profileRes.data.status !== "active") return { kind: "inactive" };

  const roles = (rolesRes.data ?? []).map((r) => r.role as AppRole);
  return {
    kind: "ok",
    session: {
      userId: user.id,
      email: user.email ?? profileRes.data.email,
      profile: profileRes.data,
      roles,
      isAdmin: roles.includes("admin"),
    },
  };
}

export function homeFor(session: SessionContext): "/admin" | "/minha-conta" {
  return session.isAdmin ? "/admin" : "/minha-conta";
}

/** Maps auth errors to messages that never reveal whether an account exists. */
export function authErrorMessage(error: { message?: string | undefined; status?: number | undefined } | null): string {
  if (!error) return "";
  const msg = (error.message ?? "").toLowerCase();
  if (error.status === 429 || msg.includes("rate limit") || msg.includes("too many")) {
    return "Muitas tentativas. Aguarde alguns minutos e tente novamente.";
  }
  if (msg.includes("pwned") || msg.includes("weak") || msg.includes("known to be")) {
    return "Essa senha é muito comum ou já apareceu em vazamentos. Escolha outra.";
  }
  if (msg.includes("current password") || msg.includes("reauthentication")) {
    return "A senha atual está incorreta.";
  }
  if (msg.includes("same") && msg.includes("password")) {
    return "A nova senha deve ser diferente da atual.";
  }
  if (msg.includes("password") && (msg.includes("least") || msg.includes("characters"))) {
    return "A senha não atende aos requisitos mínimos.";
  }
  return "E-mail ou senha inválidos, ou acesso indisponível.";
}

/** Client-side attempt throttle; the auth server enforces its own rate limits too. */
const attempts: number[] = [];
export function registerAttempt(max = 5, windowMs = 60_000): number {
  const now = Date.now();
  while (attempts.length && now - (attempts[0] ?? 0) > windowMs) attempts.shift();
  if (attempts.length >= max) return Math.ceil((windowMs - (now - (attempts[0] ?? now))) / 1000);
  attempts.push(now);
  return 0;
}
