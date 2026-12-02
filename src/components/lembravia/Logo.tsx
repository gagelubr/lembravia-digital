import { cn } from "@/lib/utils";

export function Logo({ className, tagline = false, inverted = false }: { className?: string; tagline?: boolean; inverted?: boolean }) {
  return (
    <div className={cn("flex flex-col", className)}>
      <span className={cn("font-serif text-2xl font-semibold tracking-tight", inverted ? "text-sidebar-foreground" : "text-foreground")}>
        Lembra<span className="text-gold">via</span>
      </span>
      {tagline && (
        <span className={cn("mt-1 text-sm", inverted ? "text-sidebar-foreground/70" : "text-muted-foreground")}>
          Momentos passam. Memórias ficam.
        </span>
      )}
    </div>
  );
}
