import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/Shared/Components/ui/input";
import { Label } from "@/Shared/Components/ui/label";
import { Checkbox } from "@/Shared/Components/ui/checkbox";
import { Logo } from "@/Shared/Components/Logo";
import { LoginIllustration } from "@/Shared/Components/LoginIllustration";
import {useNavigate} from 'react-router'

export function LoginPage() {
  const navigate = useNavigate();
  return (
    <div className="grid h-dvh overflow-hidden lg:grid-cols-2">
      <aside className="relative hidden min-h-0 flex-col justify-between overflow-hidden bg-sidebar p-6 text-sidebar-foreground lg:flex xl:p-8">
        <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-primary/15 blur-3xl" />
        <Logo />
        <div className="relative space-y-4">
          <h1 className="max-w-md text-2xl font-bold leading-tight tracking-tight xl:text-3xl">
            Cada condomínio protegido, <span className="text-primary">cada serviço fiscalizado.</span>
          </h1>
          <p className="max-w-md text-sidebar-muted">
            Agende dedetizações, acompanhe as equipes em campo e controle produtos e custos em um só lugar.
          </p>
        </div>
        <LoginIllustration />
      </aside>

      <main className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>
          <h2 className="text-3xl font-bold tracking-tight">Bem-vindo de volta</h2>
          <p className="mt-2 text-sm text-muted-foreground">Entre com suas credenciais para acessar o sistema.</p>
          <form
            className="mt-8 space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              navigate("/visao-geral");
            }}
          >
            <div className="grid gap-1.5">
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" type="email" placeholder="voce@empresa.com.br" className="h-11" />
            </div>
            <div className="grid gap-1.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="senha">Senha</Label>
                <button type="button" className="text-xs font-medium text-muted-foreground hover:text-foreground">Esqueceu a senha?</button>
              </div>
              <Input id="senha" type="password" placeholder="••••••••" className="h-11" />
            </div>
            <div className="flex items-center gap-2">
              <Checkbox id="lembrar" />
              <Label htmlFor="lembrar" className="font-normal text-muted-foreground">Manter conectado</Label>
            </div>
            <Button type="submit" className="h-11 w-full font-semibold">Entrar</Button>
          </form>
          <p className="mt-8 flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="size-4" /> Acesso restrito a colaboradores autorizados.
          </p>
        </div>
      </main>
    </div>
  );
}
