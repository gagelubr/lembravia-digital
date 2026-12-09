import { createFileRoute, Link, Outlet, redirect } from "@tanstack/react-router";
import { ClipboardList, LayoutDashboard, LogOut, Settings, Users } from "lucide-react";
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarInset, SidebarMenu,
  SidebarMenuButton, SidebarMenuItem, SidebarProvider, SidebarTrigger,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/lembravia/Logo";
import { useSignOut } from "@/hooks/use-sign-out";

export const Route = createFileRoute("/_authenticated/admin")({
  beforeLoad: ({ context }) => {
    if (!context.session.isAdmin) throw redirect({ to: "/minha-conta" });
  },
  component: AdminLayout,
});

const NAV = [
  { to: "/admin", label: "Visão geral", icon: LayoutDashboard, exact: true },
  { to: "/admin/usuarios", label: "Usuários", icon: Users, exact: false },
  { to: "/admin/auditoria", label: "Auditoria", icon: ClipboardList, exact: false },
  { to: "/admin/configuracoes", label: "Configurações", icon: Settings, exact: false },
] as const;

function AdminLayout() {
  const { session } = Route.useRouteContext();
  const signOut = useSignOut();
  const name = session.profile.full_name || session.email;
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader className="px-3 py-4"><Logo className="text-xl" /></SidebarHeader>
        <SidebarContent className="px-2">
          <SidebarMenu>
            {NAV.map((n) => (
              <SidebarMenuItem key={n.to}>
                <SidebarMenuButton asChild tooltip={n.label}>
                  <Link to={n.to} activeOptions={{ exact: n.exact }} activeProps={{ "data-active": true }}>
                    <n.icon /><span>{n.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={signOut} tooltip="Sair"><LogOut /><span>Sair</span></SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="grid h-14 grid-cols-[auto_minmax(0,1fr)] items-center gap-3 border-b px-4">
          <SidebarTrigger />
          <div className="flex min-w-0 items-center justify-end gap-3">
            <div className="min-w-0 text-right">
              <p className="truncate text-sm font-medium">{name}</p>
              <p className="truncate text-xs text-muted-foreground">Administrador</p>
            </div>
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-foreground text-sm font-medium text-gold">
              {name.charAt(0).toUpperCase()}
            </div>
          </div>
        </header>
        <main className="p-4 md:p-8"><Outlet /></main>
      </SidebarInset>
    </SidebarProvider>
  );
}
