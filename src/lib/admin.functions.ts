import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const setUserStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z.object({ userId: z.string().uuid(), status: z.enum(["active", "inactive"]) }).parse(d),
  )
  .handler(async ({ data, context }) => {
    const { data: isAdmin, error: roleError } = await context.supabase.rpc("is_active_admin", {
      _user_id: context.userId,
    });
    if (roleError || isAdmin !== true) throw new Error("Acesso negado.");
    if (data.userId === context.userId) throw new Error("Você não pode alterar o status da própria conta.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data: target, error: targetError } = await supabaseAdmin
      .from("profiles")
      .select("id, status")
      .eq("id", data.userId)
      .maybeSingle();
    if (targetError || !target) throw new Error("Usuário não encontrado.");
    if (target.status === data.status) return { ok: true };

    const { error: updError } = await supabaseAdmin
      .from("profiles")
      .update({ status: data.status })
      .eq("id", data.userId);
    if (updError) throw new Error("Não foi possível atualizar o status.");

    // Banning revokes refresh, so existing sessions stop working once their token expires.
    const { error: banError } = await supabaseAdmin.auth.admin.updateUserById(data.userId, {
      ban_duration: data.status === "inactive" ? "876000h" : "none",
    });
    if (banError) console.error("ban update failed", banError.message);

    await supabaseAdmin.from("audit_logs").insert({
      user_id: context.userId,
      action: data.status === "inactive" ? "user.deactivated" : "user.activated",
      entity_type: "profile",
      entity_id: data.userId,
      metadata: { previous_status: target.status, new_status: data.status },
    });

    return { ok: true };
  });
