import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("rounded-2xl border bg-card p-5 shadow-sm backdrop-blur-sm", className)}>{children}</div>;
}

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "primary",
}: {
  label: string;
  value: string;
  hint: string;
  icon: LucideIcon;
  tone?: "primary" | "accent" | "dark";
}) {
  return (
    <Panel className={cn("relative overflow-hidden", tone === "dark" && "bg-sidebar text-sidebar-foreground")}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className={cn("text-sm text-muted-foreground", tone === "dark" && "text-sidebar-muted")}>{label}</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight">{value}</p>
        </div>
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-xl",
            tone === "primary" && "bg-primary text-primary-foreground",
            tone === "accent" && "bg-accent text-accent-foreground",
            tone === "dark" && "bg-primary text-primary-foreground",
          )}
        >
          <Icon className="size-4" />
        </span>
      </div>
      <p className={cn("mt-3 text-xs text-muted-foreground", tone === "dark" && "text-sidebar-muted")}>{hint}</p>
    </Panel>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Ativo: "bg-primary/25 text-foreground",
    Ativa: "bg-primary/25 text-foreground",
    "Em dia": "bg-primary/25 text-foreground",
    "Em campo": "bg-primary/25 text-foreground",
    Disponível: "bg-primary/25 text-foreground",
    Pendente: "bg-accent/20 text-accent",
    Manutenção: "bg-accent/20 text-accent",
    "Estoque baixo": "bg-accent/20 text-accent",
    Férias: "bg-muted text-muted-foreground",
    Inativo: "bg-muted text-muted-foreground",
    "Em uso": "bg-secondary text-secondary-foreground",
  };
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold", map[status] ?? "bg-muted text-muted-foreground")}>
      {status}
    </span>
  );
}
