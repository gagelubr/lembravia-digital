import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AuthShell } from "@/components/lembravia/AuthShell";
import { registerAttempt } from "@/lib/session";

export const Route = createFileRoute("/recuperar-senha")({
  head: () => ({
    meta: [
      { title: "Recuperar senha — Lembravia" },
      { name: "description", content: "Receba um link para redefinir sua senha." },
      { property: "og:title", content: "Recuperar senha — Lembravia" },
      { property: "og:description", content: "Receba um link para redefinir sua senha." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RecoverPage,
});

function RecoverPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const wait = registerAttempt(3);
    if (wait > 0) return setError(`Muitas tentativas. Aguarde ${wait} segundos.`);
    setLoading(true);
    await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: `${window.location.origin}/redefinir-senha`,
    });
    setLoading(false);
    // Same answer whether or not the account exists.
    setSent(true);
  }

  return (
    <AuthShell title="Recuperar senha" subtitle="Informe seu e-mail para receber um link de redefinição.">
      {sent ? (
        <Alert><AlertDescription>Se houver uma conta com esse e-mail, você receberá um link para redefinir a senha em instantes. Verifique também a caixa de spam.</AlertDescription></Alert>
      ) : (
        <form onSubmit={onSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">E-mail</Label>
            <Input id="email" type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {error && <Alert variant="destructive"><AlertDescription>{error}</AlertDescription></Alert>}
          <Button type="submit" className="w-full" size="lg" disabled={loading || !email}>
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Enviar link
          </Button>
        </form>
      )}
      <Link to="/login" className="mt-6 inline-block text-sm text-gold-dark hover:underline">Voltar para o login</Link>
    </AuthShell>
  );
}
