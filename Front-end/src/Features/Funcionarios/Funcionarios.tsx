import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, StatusBadge } from "@/Shared/Components/ui";
import { DataTable } from "@/Shared/Components/DataTable";
import { RegisterDialog } from "@/Shared/Components/RegisterDialog";
import { funcionarios } from "@/lib/mock-data";

export function Funcionarios() {
  return (
    <>
      <PageHeader
        title="Funcionários"
        subtitle={`${funcionarios.length} colaboradores`}
        action={
          <RegisterDialog
            title="Cadastrar funcionário"
            description="Informe os dados do colaborador."
            successMessage="Funcionário cadastrado (protótipo)."
            fields={[
              { name: "nome", label: "Nome completo", full: true },
              { name: "cpf", label: "CPF" },
              { name: "cargo", label: "Cargo" },
              { name: "equipe", label: "Equipe" },
              { name: "telefone", label: "Telefone" },
              { name: "email", label: "E-mail", type: "email", full: true },
            ]}
            trigger={<Button><Plus className="size-4" /> Cadastrar funcionário</Button>}
          />
        }
      />
      <DataTable
        rows={funcionarios}
        columns={[
          {
            key: "nome", header: "Nome",
            render: (r) => (
              <span className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
                  {r.nome.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </span>
                <span className="font-medium">{r.nome}</span>
              </span>
            ),
          },
          { key: "cargo", header: "Cargo", render: (r) => r.cargo },
          { key: "equipe", header: "Equipe", render: (r) => r.equipe },
          { key: "tel", header: "Telefone", render: (r) => r.telefone },
          { key: "adm", header: "Admissão", render: (r) => r.admissao },
          { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />
    </>
  );
}
