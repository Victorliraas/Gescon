import { useState } from "react";
import { cn } from "@/lib/utils";

const buildings = [
  { id: "a", name: "Res. Jardim das Flores", x: 40, w: 90, h: 190, status: "Concluído" },
  { id: "b", name: "Cond. Vista Mar", x: 150, w: 110, h: 260, status: "Em andamento" },
  { id: "c", name: "Ed. Monte Verde", x: 280, w: 80, h: 160, status: "Agendado" },
  { id: "d", name: "Res. Parque Sul", x: 380, w: 90, h: 220, status: "Concluído" },
];

export function LoginIllustration() {
  const [active, setActive] = useState("b");
  const current = buildings.find((b) => b.id === active) ?? buildings[1]!;
  const base = 340;

  return (
    <div className="relative w-full max-w-lg">
      <svg viewBox="0 0 510 380" className="h-auto max-h-[28vh] w-full object-contain" role="img" aria-label="Condomínios sendo inspecionados">
        <circle cx="420" cy="70" r="36" className="fill-primary/20" />
        {buildings.map((b) => {
          const on = b.id === active;
          const top = base - b.h;
          return (
            <g key={b.id} className="cursor-pointer" onMouseEnter={() => setActive(b.id)} onClick={() => setActive(b.id)}>
              <rect x={b.x} y={top} width={b.w} height={b.h} rx="8"
                className={cn("transition-all duration-300", on ? "fill-primary" : "fill-sidebar-foreground/10 hover:fill-sidebar-foreground/20")} />
              {Array.from({ length: Math.floor((b.h - 30) / 30) }).map((_, r) =>
                Array.from({ length: Math.floor((b.w - 16) / 24) }).map((__, c) => (
                  <rect key={`${r}-${c}`} x={b.x + 14 + c * 24} y={top + 18 + r * 30} width="12" height="14" rx="2"
                    className={on ? "fill-sidebar/40" : "fill-sidebar-foreground/15"} />
                )),
              )}
              {on && (
                <rect x={b.x + 4} y={top + 6} width={b.w - 8} height="3" rx="1.5" className="fill-accent animate-scan" />
              )}
            </g>
          );
        })}
        <rect x="20" y={base} width="470" height="4" rx="2" className="fill-sidebar-foreground/30" />
        {/* técnico com pulverizador */}
        <g transform={`translate(${current.x + current.w / 2 - 20}, ${base - 52})`} className="transition-transform duration-500">
          <circle cx="14" cy="8" r="8" className="fill-sidebar-foreground" />
          <rect x="6" y="18" width="16" height="24" rx="5" className="fill-accent" />
          <rect x="0" y="20" width="8" height="16" rx="3" className="fill-sidebar-foreground/60" />
          <path d="M22 26 L40 22" strokeWidth="3" strokeLinecap="round" className="stroke-sidebar-foreground" />
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx="42" cy="22" r="3" className="fill-primary/70 animate-spray"
              style={{ animationDelay: `${i * 0.4}s`, ["--dx" as string]: `${20 + i * 6}px`, ["--dy" as string]: `${-14 + i * 6}px` }} />
          ))}
          <rect x="8" y="42" width="5" height="10" className="fill-sidebar-foreground" />
          <rect x="16" y="42" width="5" height="10" className="fill-sidebar-foreground" />
        </g>
        {/* insetos */}
        {current.status !== "Concluído" && [0, 1].map((i) => (
          <g key={i} transform={`translate(${current.x + 10 + i * 40}, ${base - current.h - 14})`}>
            <g className="animate-bug" style={{ animationDelay: `${i * 0.8}s` }}>
              <ellipse cx="0" cy="0" rx="5" ry="3.5" className="fill-accent" />
              <path d="M-4 -3 l-3 -3 M4 -3 l3 -3 M-4 3 l-3 3 M4 3 l3 3" strokeWidth="1.2" className="stroke-accent" />
            </g>
          </g>
        ))}
      </svg>

      <div className="mt-2 flex items-center justify-between gap-3 rounded-2xl border border-sidebar-border bg-sidebar-accent p-3 backdrop-blur-md">
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{current.name}</p>
          <p className="text-xs text-sidebar-muted">Passe o mouse sobre os prédios</p>
        </div>
        <span className={cn("shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
          current.status === "Concluído" ? "bg-primary text-primary-foreground" : current.status === "Em andamento" ? "bg-accent text-accent-foreground" : "bg-sidebar-foreground/15")}>
          {current.status}
        </span>
      </div>
    </div>
  );
}
