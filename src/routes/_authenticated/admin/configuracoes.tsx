import { createFileRoute } from "@tanstack/react-router";
import { ChangePasswordForm } from "@/components/lembravia/ChangePasswordForm";

export const Route = createFileRoute("/_authenticated/admin/configuracoes")({
  head: () => ({ meta: [{ title: "Configurações — Lembravia" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const { session } = Route.useRouteContext();
  return (
    <div className="max-w-lg">
      <h1 className="font-serif text-3xl">Configurações</h1>
      <p className="mt-2 text-muted-foreground">{session.email}</p>
      <h2 className="mt-10 mb-4 font-serif text-xl">Alterar senha</h2>
      <ChangePasswordForm />
    </div>
  );
}
