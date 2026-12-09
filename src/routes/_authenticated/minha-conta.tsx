import { useState, type FormEvent } from "react";
import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/lembravia/Logo";
import { ChangePasswordForm } from "@/components/lembravia/ChangePasswordForm";
import { useSignOut } from "@/hooks/use-sign-out";

export const Route = createFileRoute("/_authenticated/minha-conta")({
  head: () => ({ meta: [{ title: "Minha conta — Lembravia" }] }),
  beforeLoad: ({ context }) => {
    if (context.session.isAdmin) throw redirect({ to: "/admin" });
  },
  component: AccountPage,
});

function AccountPage() {
  const { session } = Route.useRouteContext();
  const router = useRouter();
  const signOut = useSignOut();
  const [fullName, setFullName] = useState(session.profile.full_name ?? "");
  const [phone, setPhone] = useState(session.profile.phone ?? "");
  const [saving, setSaving] = useState(false);

  async function onSave(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from("profiles")
      .update({ full_name: fullName.trim() || null, phone: phone.trim() || null }).eq("id", session.userId);
    setSaving(false);
    if (error) { toast.error("Não foi possível salvar seus dados."); return; }
    toast.success("Dados atualizados.");
    router.invalidate();
  }

  return (
    <div className="min-h-screen bg-beige">
      <header className="flex items-center justify-between border-b bg-background px-4 py-3 md:px-8">
        <Logo className="text-xl" />
        <Button variant="ghost" onClick={signOut}>Sair</Button>
      </header>
      <div className="mx-auto max-w-lg px-4 py-10">
        <h1 className="font-serif text-3xl">Minha conta</h1>
        <p className="mt-2 text-muted-foreground">{session.email}</p>
        <form onSubmit={onSave} className="mt-8 space-y-4">
          <div className="space-y-2"><Label htmlFor="name">Nome completo</Label><Input id="name" value={fullName} onChange={(e) => setFullName(e.target.value)} maxLength={120} /></div>
          <div className="space-y-2"><Label htmlFor="phone">Telefone</Label><Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={30} /></div>
          <Button type="submit" disabled={saving}>{saving ? "Salvando..." : "Salvar"}</Button>
        </form>
        <h2 className="mt-12 mb-4 font-serif text-xl">Alterar senha</h2>
        <ChangePasswordForm />
      </div>
    </div>
  );
}
