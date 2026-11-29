import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, StatusBadge } from "@/Shared/Components/ui";
import { DataTable } from "@/Shared/Components/DataTable";
import { RegisterDialog } from "@/Shared/Components/RegisterDialog";
import { maquinas } from "@/lib/mock-data";

export function Maquinario() {
  return (
    <>
      <PageHeader
        title="Maquinário"
        subtitle={`${maquinas.length} equipamentos cadastrados`}
        action={
          <RegisterDialog
            title="Cadastrar máquina"
            description="Informe os dados do equipamento."
            successMessage="Máquina cadastrada (protótipo)."
            fields={[
              { name: "nome", label: "Nome da máquina", full: true },
              { name: "modelo", label: "Modelo" },
              { name: "serie", label: "Nº de série" },
              { name: "aquisicao", label: "Data de aquisição", type: "date" },
              { name: "manutencao", label: "Última manutenção", type: "date" },
            ]}
            trigger={<Button><Plus className="size-4" /> Cadastrar máquina</Button>}
          />
        }
      />
      <DataTable
        rows={maquinas}
        columns={[
          { key: "nome", header: "Máquina", render: (r) => <span className="font-medium">{r.nome}</span> },
          { key: "modelo", header: "Modelo", render: (r) => r.modelo },
          { key: "serie", header: "Nº de série", render: (r) => r.serie },
          { key: "aq", header: "Aquisição", render: (r) => r.aquisicao },
          { key: "man", header: "Última manutenção", render: (r) => r.manutencao },
          { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />
    </>
  );
}
