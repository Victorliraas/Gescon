import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={cn("size-9 shrink-0", className)} aria-hidden="true">
      <rect width="64" height="64" rx="16" className="fill-sidebar" />
      <path d="M32 10 50 17v14c0 11-7.5 19-18 23-10.5-4-18-12-18-23V17z" className="fill-primary" />
      <path d="M24 33h16M32 25v16" className="stroke-sidebar" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ className, collapsed }: { className?: string; collapsed?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark className="ring-1 ring-sidebar-border rounded-[10px]" />
      {!collapsed && (
        <span className="font-display text-xl font-bold tracking-tight">
          Gescon<span className="text-primary">.</span>
        </span>
      )}
    </div>
  );
}
