import { createFileRoute, redirect } from "@tanstack/react-router";
import { homeFor, loadSession } from "@/lib/session";

export const Route = createFileRoute("/")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Lembravia" },
      { name: "description", content: "Área operacional da Lembravia." },
      { property: "og:title", content: "Lembravia" },
      { property: "og:description", content: "Momentos passam. Memórias ficam." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  beforeLoad: async () => {
    // Invite and recovery links land here; send them to set a password.
    if (typeof window !== "undefined" && /type=(recovery|invite)/.test(window.location.hash)) {
      throw redirect({ to: "/redefinir-senha", hash: window.location.hash.slice(1) });
    }
    const res = await loadSession();
    if (res.kind === "ok") throw redirect({ to: homeFor(res.session) });
    throw redirect({ to: "/login" });
  },
  component: () => null,
});
