import { useState,useEffect } from "react";
import { SidebarBody } from "./AppSidebar";
import { cn } from "cn";
import {Sheet,SheetContent,SheetTitle} from '@/Shared/Components/ui/sheet'
import { AppHeader } from "./AppHeader";
import { Outlet } from "react-router";

export function AppLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <div className="flex min-h-screen w-full">
      <aside className={cn("sticky top-0 hidden h-screen shrink-0 transition-[width] duration-300 md:block", collapsed ? "w-20" : "w-64")}>
        <SidebarBody collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      </aside>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-72 border-none p-0">
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SidebarBody collapsed={false} onNavigate={() => setMobileOpen(false)} />
        </SheetContent>
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onOpenMobile={() => setMobileOpen(true)} dark={dark} onToggleDark={() => setDark((d) => !d)} />
        <main className="flex-1 space-y-6 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}