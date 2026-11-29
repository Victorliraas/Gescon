import { Building2, CalendarCheck, ClipboardCheck, AlertTriangle, CheckCircle2, Info } from "lucide-react";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/Shared/Components/ui/chart"
import { PageHeader, Panel, StatCard } from "@/Shared/Components/ui";
import { atividades, servicosMes } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

const config = {
  servicos: { label: "Dedetizações", color: "var(--primary)" },
  inspecoes: { label: "Inspeções", color: "var(--accent)" },
} satisfies ChartConfig;

export function VisaoGeral() {
  return (
    <>
      <PageHeader title="Visão geral" subtitle="Acompanhe a operação de novembro de 2026." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Condomínios ativos" value="48" hint="+3 novos este mês" icon={Building2} tone="dark" />
        <StatCard label="Serviços no mês" value="58" hint="+23% em relação a outubro" icon={CalendarCheck} />
        <StatCard label="Inspeções realizadas" value="36" hint="94% aprovadas" icon={ClipboardCheck} />
        <StatCard label="Pendências" value="5" hint="2 com prazo vencendo" icon={AlertTriangle} tone="accent" />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <h2 className="font-semibold">Serviços por mês</h2>
          <p className="text-sm text-muted-foreground">Dedetizações e inspeções nos últimos 6 meses</p>
          <ChartContainer config={config} className="mt-4 h-72 w-full">
            <AreaChart data={servicosMes} margin={{ left: -20, right: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="mes" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Area dataKey="servicos" type="monotone" fill="var(--color-servicos)" fillOpacity={0.35} stroke="var(--color-servicos)" strokeWidth={2} />
              <Area dataKey="inspecoes" type="monotone" fill="var(--color-inspecoes)" fillOpacity={0.15} stroke="var(--color-inspecoes)" strokeWidth={2} />
            </AreaChart>
          </ChartContainer>
        </Panel>
        <Panel>
          <h2 className="font-semibold">Atividades recentes</h2>
          <ul className="mt-4 space-y-4">
            {atividades.map((a) => {
              const Icon = a.tipo === "ok" ? CheckCircle2 : a.tipo === "alerta" ? AlertTriangle : Info;
              return (
                <li key={a.id} className="flex gap-3">
                  <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-xl",
                    a.tipo === "ok" ? "bg-primary text-primary-foreground" : a.tipo === "alerta" ? "bg-accent/20 text-accent" : "bg-muted text-muted-foreground")}>
                    <Icon className="size-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{a.titulo}</p>
                    <p className="truncate text-xs text-muted-foreground">{a.local} · {a.quem}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted-foreground">{a.quando}</span>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>
    </>
  );
}
