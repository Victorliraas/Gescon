
import { Receipt, TrendingDown, TrendingUp, FileText, Plus } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Button } from "@/Shared/Components/ui/button";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/Shared/Components/ui/chart";
import { PageHeader, Panel, StatCard } from "@/Shared/Components/ui";
import { RegisterDialog } from "@/Shared/Components/RegisterDialog";
import { brl, custosMes, notas } from "@/lib/mock-data";

const config = {
  produtos: { label: "Produtos", color: "var(--primary)" },
  operacional: { label: "Operacional", color: "var(--foreground)" },
  manutencao: { label: "Manutenção", color: "var(--accent)" },
} satisfies ChartConfig;

export function Administrativo() {
  return (
    <>
      <PageHeader
        title="Administrativo"
        subtitle="Visão financeira da operação."
        action={
          <RegisterDialog
            title="Lançar nota"
            description="Registre uma nota fiscal de despesa."
            successMessage="Nota lançada (protótipo)."
            fields={[
              { name: "numero", label: "Número da nota" },
              { name: "data", label: "Data de emissão", type: "date" },
              { name: "fornecedor", label: "Fornecedor", full: true },
              { name: "categoria", label: "Categoria" },
              { name: "valor", label: "Valor (R$)", type: "number" },
            ]}
            trigger={<Button><Plus className="size-4" /> Lançar nota</Button>}
          />
        }
      />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Receita do mês" value={brl(48600)} hint="48 contratos ativos" icon={TrendingUp} tone="dark" />
        <StatCard label="Custos do mês" value={brl(14300)} hint="+6% em relação a outubro" icon={TrendingDown} tone="accent" />
        <StatCard label="Notas lançadas" value="27" hint="4 nesta semana" icon={Receipt} />
        <StatCard label="Contratos a renovar" value="6" hint="Próximos 30 dias" icon={FileText} />
      </div>
      <div className="grid gap-4 xl:grid-cols-3">
        <Panel className="xl:col-span-2">
          <h2 className="font-semibold">Custos dos meses</h2>
          <p className="text-sm text-muted-foreground">Distribuição por categoria nos últimos 6 meses</p>
          <ChartContainer config={config} className="mt-4 h-72 w-full">
            <BarChart data={custosMes} margin={{ left: -4, right: 8 }}>
              <CartesianGrid vertical={false} />
              <XAxis dataKey="mes" tickLine={false} axisLine={false} />
              <YAxis tickLine={false} axisLine={false} tickFormatter={(v: number) => `${v / 1000}k`} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar dataKey="produtos" stackId="a" fill="var(--color-produtos)" />
              <Bar dataKey="operacional" stackId="a" fill="var(--color-operacional)" />
              <Bar dataKey="manutencao" stackId="a" fill="var(--color-manutencao)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </Panel>
        <Panel>
          <h2 className="font-semibold">Últimas notas</h2>
          <ul className="mt-4 divide-y">
            {notas.map((n) => (
              <li key={n.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{n.fornecedor}</p>
                  <p className="text-xs text-muted-foreground">{n.numero} · {n.categoria} · {n.data}</p>
                </div>
                <span className="shrink-0 text-sm font-semibold">{brl(n.valor)}</span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
