// Dados fictícios para o protótipo.
export const clientes = [
  { id: "1", nome: "Residencial Jardim das Flores", cnpj: "12.345.678/0001-90", sindico: "Marcos Andrade", telefone: "(81) 99812-3344", bairro: "Boa Viagem", ultimo: "12/11/2026", status: "Em dia" },
  { id: "2", nome: "Condomínio Vista Mar", cnpj: "23.456.789/0001-01", sindico: "Ana Beatriz Costa", telefone: "(81) 98877-1020", bairro: "Pina", ultimo: "20/11/2026", status: "Em dia" },
  { id: "3", nome: "Edifício Monte Verde", cnpj: "34.567.890/0001-12", sindico: "Carlos Mendes", telefone: "(81) 99654-7788", bairro: "Casa Forte", ultimo: "02/10/2026", status: "Pendente" },
  { id: "4", nome: "Residencial Parque Sul", cnpj: "45.678.901/0001-23", sindico: "Juliana Freitas", telefone: "(81) 98123-4567", bairro: "Imbiribeira", ultimo: "25/11/2026", status: "Em dia" },
  { id: "5", nome: "Condomínio Solar das Palmeiras", cnpj: "56.789.012/0001-34", sindico: "Roberto Lima", telefone: "(81) 99001-2233", bairro: "Graças", ultimo: "15/09/2026", status: "Inativo" },
  { id: "6", nome: "Edifício Recife Antigo", cnpj: "67.890.123/0001-45", sindico: "Patrícia Souza", telefone: "(81) 98765-4321", bairro: "Recife", ultimo: "18/11/2026", status: "Em dia" },
];

export const produtos = [
  { id: "1", nome: "Cipermetrina 25%", categoria: "Inseticida", unidade: "Litro", estoque: 42, usado: 18, custo: 89.9, status: "Disponível" },
  { id: "2", nome: "Gel Baraticida Max", categoria: "Gel", unidade: "Bisnaga", estoque: 8, usado: 34, custo: 24.5, status: "Estoque baixo" },
  { id: "3", nome: "Raticida Bloco Parafinado", categoria: "Raticida", unidade: "Kg", estoque: 25, usado: 12, custo: 56.0, status: "Disponível" },
  { id: "4", nome: "Deltametrina SC", categoria: "Inseticida", unidade: "Litro", estoque: 30, usado: 9, custo: 112.3, status: "Disponível" },
  { id: "5", nome: "Cupinicida Fipronil", categoria: "Cupinicida", unidade: "Litro", estoque: 5, usado: 7, custo: 145.0, status: "Estoque baixo" },
  { id: "6", nome: "Pó Antiformiga", categoria: "Formicida", unidade: "Kg", estoque: 19, usado: 6, custo: 38.7, status: "Disponível" },
];

export const funcionarios = [
  { id: "1", nome: "João Pereira", cargo: "Técnico aplicador", equipe: "Equipe Norte", telefone: "(81) 99111-2233", admissao: "03/2022", status: "Em campo" },
  { id: "2", nome: "Fernanda Rocha", cargo: "Fiscal de serviços", equipe: "Equipe Sul", telefone: "(81) 98222-3344", admissao: "07/2021", status: "Ativo" },
  { id: "3", nome: "Lucas Almeida", cargo: "Técnico aplicador", equipe: "Equipe Sul", telefone: "(81) 99333-4455", admissao: "01/2024", status: "Em campo" },
  { id: "4", nome: "Mariana Santos", cargo: "Assistente administrativo", equipe: "Escritório", telefone: "(81) 98444-5566", admissao: "11/2020", status: "Ativo" },
  { id: "5", nome: "Pedro Henrique", cargo: "Fiscal de serviços", equipe: "Equipe Norte", telefone: "(81) 99555-6677", admissao: "05/2023", status: "Férias" },
];

export const maquinas = [
  { id: "1", nome: "Pulverizador Costal 20L", modelo: "Guarany PJH", serie: "GP-20-0912", aquisicao: "02/2023", manutencao: "10/10/2026", status: "Em uso" },
  { id: "2", nome: "Termonebulizador", modelo: "IGEBA TF-35", serie: "IG-35-4471", aquisicao: "08/2022", manutencao: "05/11/2026", status: "Disponível" },
  { id: "3", nome: "Atomizador Motorizado", modelo: "Stihl SR 420", serie: "ST-420-1180", aquisicao: "04/2024", manutencao: "28/08/2026", status: "Manutenção" },
  { id: "4", nome: "Pulverizador Elétrico 16L", modelo: "Jacto PJB", serie: "JC-16-3320", aquisicao: "11/2024", manutencao: "15/11/2026", status: "Disponível" },
  { id: "5", nome: "Nebulizador ULV", modelo: "Fontan Portastar", serie: "FP-ULV-077", aquisicao: "06/2021", manutencao: "01/09/2026", status: "Em uso" },
];

export const servicosMes = [
  { mes: "Jun", servicos: 38, inspecoes: 22 },
  { mes: "Jul", servicos: 42, inspecoes: 26 },
  { mes: "Ago", servicos: 35, inspecoes: 24 },
  { mes: "Set", servicos: 51, inspecoes: 31 },
  { mes: "Out", servicos: 47, inspecoes: 29 },
  { mes: "Nov", servicos: 58, inspecoes: 36 },
];

export const custosMes = [
  { mes: "Jun", produtos: 4200, operacional: 6100, manutencao: 900 },
  { mes: "Jul", produtos: 4800, operacional: 6300, manutencao: 1400 },
  { mes: "Ago", produtos: 3900, operacional: 6000, manutencao: 700 },
  { mes: "Set", produtos: 5600, operacional: 6800, manutencao: 1100 },
  { mes: "Out", produtos: 5100, operacional: 6600, manutencao: 2300 },
  { mes: "Nov", produtos: 6200, operacional: 7100, manutencao: 1000 },
];

export const atividades = [
  { id: "1", titulo: "Dedetização concluída", local: "Condomínio Vista Mar", quem: "João Pereira", quando: "há 25 min", tipo: "ok" },
  { id: "2", titulo: "Inspeção registrada", local: "Residencial Parque Sul", quem: "Fernanda Rocha", quando: "há 1 h", tipo: "info" },
  { id: "3", titulo: "Estoque baixo: Gel Baraticida", local: "Almoxarifado", quem: "Sistema", quando: "há 3 h", tipo: "alerta" },
  { id: "4", titulo: "Novo cliente cadastrado", local: "Edifício Recife Antigo", quem: "Mariana Santos", quando: "ontem", tipo: "info" },
  { id: "5", titulo: "Máquina enviada à manutenção", local: "Atomizador Stihl SR 420", quem: "Pedro Henrique", quando: "ontem", tipo: "alerta" },
];

export const notas = [
  { id: "1", numero: "NF 004512", fornecedor: "AgroQuímica Recife", categoria: "Produtos", data: "22/11/2026", valor: 3240.5 },
  { id: "2", numero: "NF 004498", fornecedor: "Posto Litoral", categoria: "Combustível", data: "20/11/2026", valor: 860.0 },
  { id: "3", numero: "NF 004471", fornecedor: "Mecânica Jacto Center", categoria: "Manutenção", data: "14/11/2026", valor: 1020.0 },
  { id: "4", numero: "NF 004455", fornecedor: "EPI Nordeste", categoria: "EPI", data: "08/11/2026", valor: 745.9 },
];

export const brl = (v: number) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
