import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { setUserStatus } from "@/lib/admin.functions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export const Route = createFileRoute("/_authenticated/admin/usuarios")({
  head: () => ({ meta: [{ title: "Usuários — Lembravia" }] }),
  component: UsersPage,
});

function UsersPage() {
  const { session } = Route.useRouteContext();
  const qc = useQueryClient();
  const setStatus = useServerFn(setUserStatus);
  const { data, isLoading } = useQuery({
    queryKey: ["admin", "users"],
    queryFn: async () => {
      const [p, r] = await Promise.all([
        supabase.from("profiles").select("id, full_name, email, status, created_at").order("created_at", { ascending: false }),
        supabase.from("user_roles").select("user_id, role"),
      ]);
      if (p.error) throw p.error;
      const roles = r.data ?? [];
      return p.data.map((u) => ({ ...u, isAdmin: roles.some((x) => x.user_id === u.id && x.role === "admin") }));
    },
  });
  const m = useMutation({
    mutationFn: (v: { userId: string; status: "active" | "inactive" }) => setStatus({ data: v }),
    onSuccess: () => { toast.success("Status atualizado."); qc.invalidateQueries({ queryKey: ["admin"] }); },
    onError: (e) => toast.error(e instanceof Error ? e.message : "Erro ao atualizar."),
  });
  return (
    <div>
      <h1 className="font-serif text-3xl">Usuários</h1>
      <div className="mt-6 overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader><TableRow><TableHead>Nome</TableHead><TableHead>E-mail</TableHead><TableHead>Perfil</TableHead><TableHead>Status</TableHead><TableHead /></TableRow></TableHeader>
          <TableBody>
            {isLoading && <TableRow><TableCell colSpan={5}>Carregando...</TableCell></TableRow>}
            {data?.map((u) => (
              <TableRow key={u.id}>
                <TableCell>{u.full_name || "—"}</TableCell>
                <TableCell>{u.email}</TableCell>
                <TableCell>{u.isAdmin ? "Administrador" : "Cliente"}</TableCell>
                <TableCell><Badge variant={u.status === "active" ? "default" : "secondary"}>{u.status === "active" ? "Ativa" : "Desativada"}</Badge></TableCell>
                <TableCell className="text-right">
                  {u.id !== session.userId && (
                    <Button size="sm" variant="outline" disabled={m.isPending}
                      onClick={() => m.mutate({ userId: u.id, status: u.status === "active" ? "inactive" : "active" })}>
                      {u.status === "active" ? "Desativar" : "Ativar"}
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
