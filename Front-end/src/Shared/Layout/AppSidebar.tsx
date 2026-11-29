import { ChevronsUpDown, LogOut, Settings, UserRound, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuGroup
} from "@/Shared/Components/ui/dropdown-menu";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/Shared/Components/ui/tooltip";
import { cn } from "@/lib/utils";
import { Logo } from "@/Shared/Components/Logo";
import { navItems } from "@/Shared/Components/nav";
import {useNavigate, Link, useLocation} from 'react-router'

type Props = { collapsed: boolean; onToggle?: () => void; onNavigate?: () => void };

export function SidebarBody({ collapsed, onToggle, onNavigate }: Props) {
  const navigate = useNavigate();
  const { pathname } = useLocation()

  return (
    <TooltipProvider>
      <div className="flex h-full flex-col bg-sidebar text-sidebar-foreground">
        <div className={cn("flex h-16 items-center border-b border-sidebar-border px-4", collapsed && "justify-center px-2")}>
          <Logo collapsed={collapsed} />
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
          {!collapsed && (
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-widest text-sidebar-muted/70">Menu</p>
          )}
          {navItems.map((item) => {
            const itemPath = item.url.replace(/\/$/, "");
            const currentPath = pathname.replace(/\/$/, "") || "/";
            const active = currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
            const link = (
              <Link
                key={item.url}
                to={item.url}
                aria-label={item.title}
                aria-current={active ? "page" : undefined}
                onClick={onNavigate}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-sidebar-muted transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground",
                  active && "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground",
                  collapsed && "justify-center px-0",
                )}
              >
                <item.icon className="size-5 shrink-0" />
                {!collapsed && <span className="truncate">{item.title}</span>}
              </Link>
            );
            return collapsed ? (
              <Tooltip key={item.url}>
                <TooltipTrigger asChild>{link}</TooltipTrigger>
                <TooltipContent side="right">{item.title}</TooltipContent>
              </Tooltip>
            ) : (
              link
            );
          })}
        </nav>

        {onToggle && (
          <div className="px-3 pb-2">
            <button
              onClick={onToggle}
              aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
              className={cn(
                "flex w-full items-center gap-3 rounded-xl px-3 py-2 text-sm text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground",
                collapsed && "justify-center px-0",
              )}
            >
              {collapsed ? <PanelLeftOpen className="size-5" /> : <PanelLeftClose className="size-5" />}
              {!collapsed && <span>Recolher menu</span>}
            </button>
          </div>
        )}

        <div className="border-t border-sidebar-border p-3">
          <DropdownMenuGroup>
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label="Menu do usuário"
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-sidebar-accent",
                  collapsed && "justify-center",
                )}
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary font-display text-sm font-bold text-primary-foreground">
                  VL
                </span>
                {!collapsed && (
                  <>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">Victor Lira</span>
                      <span className="block truncate text-xs text-sidebar-muted">Administrador</span>
                    </span>
                    <ChevronsUpDown className="size-4 shrink-0 text-sidebar-muted" />
                  </>
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent side="right" align="end" className="w-56">
                <DropdownMenuLabel>Minha conta</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <UserRound className="size-4" /> Perfil
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="size-4" /> Configurações
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive" onClick={() => navigate("/")}>
                  <LogOut className="size-4" /> Sair do sistema
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </DropdownMenuGroup>
        </div>
      </div>
    </TooltipProvider>
  );
}
