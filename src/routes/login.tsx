import { useState, type FormEvent } from "react";
import { createFileRoute, Link, redirect, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AuthShell } from "@/components/lembravia/AuthShell";
import { PasswordInput } from "@/components/lembravia/PasswordInput";
import { authErrorMessage, homeFor, loadSession, registerAttempt } from "@/lib/session";

const REASONS: Record<string, string> = {
  inativa: "Sua conta está desativada. Entre em contato com o suporte.",
  sessao: "Sua sessão expirou. Entre novamente.",
};

export const Route = createFileRoute("/login")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>): { motivo?: string } => {
    const m = s["motivo"];
    return typeof m === "string" && m in REASONS ? { motivo: m } : {};
  },
  head: () => ({
    meta: [
      { title: "Entrar — Lembravia" },
      { name: "description", content: "Acesse sua conta Lembravia." },
      { property: "og:title", content: "Entrar — Lembravia" },
      { property: "og:description", content: "Acesse sua conta Lembravia." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  beforeLoad: async () => {
    const res = await loadSession();
    if (res.kind === "ok") throw redirect({ to: homeFor(res.session) });
    if (res.kind === "inactive") await supabase.auth.signOut();
  },
  component: LoginPage,
});

function LoginPage() {
  const { motivo } = Route.useSearch();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const wait = registerAttempt();
    if (wait > 0) return setError(`Muitas tentativas. Aguarde ${wait} segundos.`);
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (error) {
      setLoading(false);
      return setError(authErrorMessage(error));
    }
    const res = await loadSession();
    if (res.kind !== "ok") {
      await supabase.auth.signOut();
      setLoading(false);
      return setError(res.kind === "inactive" ? REASONS["inativa"]! : authErrorMessage({ message: "" }));
    }
    navigate({ to: homeFor(res.session), replace: true });
  }

  return (
    <AuthShell title="Entrar" subtitle="Acesse sua área com seu e-mail e senha.">
      {motivo && !error && (
        <Alert className="mb-6"><AlertDescription>{REASONS[motivo]}</AlertDescription></Alert>
      )}
      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <div className="space-y-2">
          <Label htmlFor="email">E-mail</Label>
          <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="voce@exemplo.com" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Senha</Label>
            <Link to="/recuperar-senha" className="text-sm text-gold-dark hover:underline">Esqueci minha senha</Link>
          </div>
          <PasswordInput id="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
        <Button type="submit" className="w-full" size="lg" disabled={loading || !email || !password}>
          {loading && <Loader2 className="h-4 w-4 animate-spin" />}
          {loading ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </AuthShell>
  );
}
