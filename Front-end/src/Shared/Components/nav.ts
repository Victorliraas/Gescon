import { LayoutDashboard, Building2, FlaskConical, Users, Briefcase, Cog } from "lucide-react";

export const navItems = [
  { title: "Visão geral", url: "/visao-geral", icon: LayoutDashboard },
  { title: "Clientes", url: "/clientes", icon: Building2 },
  { title: "Produtos", url: "/produtos", icon: FlaskConical },
  { title: "Funcionários", url: "/funcionarios", icon: Users },
  { title: "Administrativo", url: "/administrativo", icon: Briefcase },
  { title: "Maquinário", url: "/maquinario", icon: Cog },
] as const;
