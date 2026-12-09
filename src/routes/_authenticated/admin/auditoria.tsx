import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const Route = createFileRoute("/_authenticated/admin/auditoria")({
  head: () => ({ meta: [{ title: "Auditoria — Lembravia" }] }),
  component: AuditPage,
});

const LABELS: Record<string, string> = { "user.activated": "Conta ativada", "user.deactivated": "Conta desativada" };

function AuditPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "audit"],
    queryFn: async () => {
      const { data, error } = await supabase.from("audit_logs")
        .select("id, action, entity_type, entity_id, created_at, user_id").order("created_at", { ascending: false }).limit(200);
      if (error) throw error;
      return data;
    },
  });
  return (
    <div>
      <h1 className="font-serif text-3xl">Auditoria</h1>
      <div className="mt-6 overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader><TableRow><TableHead>Data</TableHead><TableHead>Ação</TableHead><TableHead>Entidade</TableHead><TableHead>Autor</TableHead></TableRow></TableHeader>
          <TableBody>
            {isLoading && <TableRow><TableCell colSpan={4}>Carregando...</TableCell></TableRow>}
            {data?.length === 0 && <TableRow><TableCell colSpan={4} className="text-muted-foreground">Nenhum registro ainda.</TableCell></TableRow>}
            {data?.map((l) => (
              <TableRow key={l.id}>
                <TableCell className="whitespace-nowrap">{new Date(l.created_at).toLocaleString("pt-BR")}</TableCell>
                <TableCell>{LABELS[l.action] ?? l.action}</TableCell>
                <TableCell className="font-mono text-xs">{l.entity_type} {l.entity_id?.slice(0, 8)}</TableCell>
                <TableCell className="font-mono text-xs">{l.user_id?.slice(0, 8) ?? "—"}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
