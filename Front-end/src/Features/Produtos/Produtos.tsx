import { FlaskConical, Package, PackageMinus, Wallet, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, StatCard, StatusBadge } from "@/Shared/Components/ui";
import { DataTable } from "@/Shared/Components/DataTable";
import { RegisterDialog } from "@/Shared/Components/RegisterDialog";
import { brl, produtos } from "@/lib/mock-data";

export function Produtos() {
  const estoque = produtos.reduce((s, p) => s + p.estoque, 0);
  const usados = produtos.reduce((s, p) => s + p.usado, 0);
  const gasto = produtos.reduce((s, p) => s + p.usado * p.custo, 0);
  return (
    <>
      <PageHeader title="Produtos" subtitle="Controle de produtos químicos e insumos." />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Produtos disponíveis" value={String(produtos.length)} hint="Tipos cadastrados" icon={FlaskConical} tone="dark" />
        <StatCard label="Produtos em estoque" value={String(estoque)} hint="Unidades somadas" icon={Package} />
        <StatCard label="Produtos utilizados" value={String(usados)} hint="Neste mês" icon={PackageMinus} />
        <StatCard label="Total gasto no mês" value={brl(gasto)} hint="Com base no custo unitário" icon={Wallet} tone="accent" />
      </div>
      <div className="flex justify-end">
        <RegisterDialog
          title="Cadastrar produto"
          description="Informe os dados do produto."
          successMessage="Produto cadastrado (protótipo)."
          fields={[
            { name: "nome", label: "Nome do produto", full: true },
            { name: "categoria", label: "Categoria" },
            { name: "unidade", label: "Unidade" },
            { name: "estoque", label: "Quantidade em estoque", type: "number" },
            { name: "custo", label: "Custo unitário (R$)", type: "number" },
          ]}
          trigger={<Button><Plus className="size-4" /> Cadastrar produto</Button>}
        />
      </div>
      <DataTable
        rows={produtos}
        columns={[
          { key: "nome", header: "Produto", render: (r) => <span className="font-medium">{r.nome}</span> },
          { key: "cat", header: "Categoria", render: (r) => r.categoria },
          { key: "un", header: "Unidade", render: (r) => r.unidade },
          { key: "est", header: "Estoque", render: (r) => r.estoque },
          { key: "uso", header: "Utilizado (mês)", render: (r) => r.usado },
          { key: "custo", header: "Custo unit.", render: (r) => brl(r.custo) },
          { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />
    </>
  );
}
