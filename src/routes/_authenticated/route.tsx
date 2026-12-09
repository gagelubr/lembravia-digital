import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { loadSession } from "@/lib/session";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const res = await loadSession();
    if (res.kind === "signed-out") throw redirect({ to: "/login", search: { motivo: "sessao" } });
    if (res.kind === "inactive") {
      await supabase.auth.signOut();
      throw redirect({ to: "/login", search: { motivo: "inativa" } });
    }
    return { session: res.session };
  },
  component: () => <Outlet />,
});
