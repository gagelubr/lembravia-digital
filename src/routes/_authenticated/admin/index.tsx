import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const Route = createFileRoute("/_authenticated/admin/")({
  head: () => ({ meta: [{ title: "Visão geral — Lembravia" }] }),
  component: Overview,
});

async function count(status?: "active" | "inactive") {
  let q = supabase.from("profiles").select("id", { count: "exact", head: true });
  if (status) q = q.eq("status", status);
  const { count: c, error } = await q;
  if (error) throw error;
  return c ?? 0;
}

function Overview() {
  const { data } = useQuery({
    queryKey: ["admin", "overview"],
    queryFn: async () => {
      const [total, active, inactive, logs] = await Promise.all([
        count(), count("active"), count("inactive"),
        supabase.from("audit_logs").select("id", { count: "exact", head: true }),
      ]);
      return { total, active, inactive, logs: logs.count ?? 0 };
    },
  });
  const items = [
    ["Usuários cadastrados", data?.total],
    ["Contas ativas", data?.active],
    ["Contas desativadas", data?.inactive],
    ["Registros de auditoria", data?.logs],
  ] as const;
  return (
    <div>
      <h1 className="font-serif text-3xl">Visão geral</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(([label, v]) => (
          <Card key={label}>
            <CardHeader className="pb-2"><CardTitle className="text-sm font-normal text-muted-foreground">{label}</CardTitle></CardHeader>
            <CardContent className="font-serif text-3xl">{v ?? "—"}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
