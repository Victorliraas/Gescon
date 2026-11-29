import { Bell, Menu, Moon, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { navItems } from "@/Shared/Components/nav";
import { useLocation } from "react-router";

export function AppHeader({ onOpenMobile, dark, onToggleDark }: { onOpenMobile: () => void; dark: boolean; onToggleDark: () => void }) {
  const path = useLocation().pathname;
  const current = navItems.find((i) => i.url === path);
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md md:px-6">
      <Button variant="ghost" size="icon" className="md:hidden" onClick={onOpenMobile} aria-label="Abrir menu">
        <Menu className="size-5" />
      </Button>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">Gescon / {current?.title ?? ""}</p>
      </div>
      <div className="hidden items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-sm text-muted-foreground lg:flex">
        <Search className="size-4" />
        <input placeholder="Buscar condomínio, produto..." className="w-56 bg-transparent outline-hidden placeholder:text-muted-foreground" />
      </div>
      <Button variant="ghost" size="icon" onClick={onToggleDark} aria-label="Alternar tema">
        {dark ? <Sun className="size-5" /> : <Moon className="size-5" />}
      </Button>
      <Button variant="ghost" size="icon" className="relative" aria-label="Notificações">
        <Bell className="size-5" />
        <span className="absolute right-2 top-2 size-2 rounded-full bg-accent" />
      </Button>
    </header>
  );
}
