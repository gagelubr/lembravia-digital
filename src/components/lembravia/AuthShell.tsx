import type { ReactNode } from "react";
import { Logo } from "./Logo";

export function AuthShell({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="hidden flex-col justify-between bg-beige p-12 lg:flex">
        <Logo />
        <div className="max-w-md">
          <div className="mb-6 h-px w-16 bg-gold" />
          <p className="font-serif text-4xl leading-tight text-foreground">
            Momentos passam.
            <br />
            <span className="text-gold-dark">Memórias ficam.</span>
          </p>
        </div>
        <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Lembravia</p>
      </aside>
      <main className="flex items-center justify-center px-5 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <Logo tagline className="mb-10 lg:hidden" />
          <h1 className="font-serif text-3xl font-semibold text-foreground">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
      </main>
    </div>
  );
}
