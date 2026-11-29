import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader, StatusBadge } from "@/Shared/Components/ui";
import { DataTable } from "@/Shared/Components/DataTable";
import { RegisterDialog } from "@/Shared/Components/RegisterDialog";
import { clientes } from "@/lib/mock-data";

export function Clientes() {
  return (
    <>
      <PageHeader
        title="Clientes"
        subtitle={`${clientes.length} condomínios cadastrados`}
        action={
          <RegisterDialog
            title="Cadastrar novo cliente"
            description="Informe os dados do condomínio."
            successMessage="Cliente cadastrado (protótipo)."
            fields={[
              { name: "nome", label: "Nome do condomínio", full: true },
              { name: "cnpj", label: "CNPJ", placeholder: "00.000.000/0000-00" },
              { name: "sindico", label: "Síndico" },
              { name: "telefone", label: "Telefone" },
              { name: "bairro", label: "Bairro" },
              { name: "endereco", label: "Endereço", full: true },
            ]}
            trigger={<Button><Plus className="size-4" /> Cadastrar novo cliente</Button>}
          />
        }
      />
      <DataTable
        rows={clientes}
        columns={[
          { key: "nome", header: "Condomínio", render: (r) => <span className="font-medium">{r.nome}</span> },
          { key: "cnpj", header: "CNPJ", render: (r) => r.cnpj },
          { key: "sindico", header: "Síndico", render: (r) => r.sindico },
          { key: "tel", header: "Telefone", render: (r) => r.telefone },
          { key: "bairro", header: "Bairro", render: (r) => r.bairro },
          { key: "ultimo", header: "Último serviço", render: (r) => r.ultimo },
          { key: "status", header: "Status", render: (r) => <StatusBadge status={r.status} /> },
        ]}
      />
    </>
  );
}
