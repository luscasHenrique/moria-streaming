//src/components/ui-custom/DynamicSidebar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SidebarItemType, SidebarTheme } from "@/types/sidebar";

interface DynamicSidebarProps {
  userEmail: string;
  roleLabel: string;
  menuItems: SidebarItemType[];
  bottomItems: SidebarItemType[];
  theme: SidebarTheme;
  onLogout: () => void;
  homeLink?: string;
}

export default function DynamicSidebar({
  userEmail,
  roleLabel,
  menuItems,
  bottomItems,
  theme,
  onLogout,
  homeLink = "/home",
}: DynamicSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openMenus, setOpenMenus] = useState<Record<string, boolean>>({
    Gerenciar: true,
  });

  const pathname = usePathname();

  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setIsMobileOpen(false);
  }

  const toggleMenu = (label: string) => {
    if (isCollapsed) setIsCollapsed(false);
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const renderItem = (item: SidebarItemType, isBottom = false) => {
    const isActive = item.href ? pathname === item.href : false;
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isOpen = openMenus[item.label];
    const isDanger = item.variant === "danger";

    const itemColors = isDanger
      ? `${theme.dangerBase} ${theme.dangerHover}`
      : `${theme.itemBase} ${theme.itemHover}`;

    const activeColors = isActive && !isDanger ? theme.itemActive : "";

    // 1. O Botão Base (Agora limpo, sem menus escondidos dentro dele!)
    const buttonContent = (
      <Button
        variant="ghost"
        onClick={hasSubItems ? () => toggleMenu(item.label) : item.onClick}
        className={`w-full transition-all duration-200 
          ${itemColors} ${activeColors}
          ${isCollapsed ? "justify-center px-0" : "justify-between"}
        `}
      >
        <div
          className={`flex items-center ${isCollapsed ? "justify-center w-full" : ""}`}
        >
          <item.icon className={`${isCollapsed ? "" : "mr-3"} h-5 w-5`} />
          {!isCollapsed && <span>{item.label}</span>}
        </div>

        {!isCollapsed && hasSubItems && (
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isOpen ? `rotate-180 ${theme.chevronOpen}` : ""}`}
          />
        )}
      </Button>
    );

    // 2. Envelopamos no Link (se houver href)
    const wrappedButton =
      item.href && !hasSubItems ? (
        <Link href={item.href} className="w-full">
          {buttonContent}
        </Link>
      ) : (
        buttonContent
      );

    // 3. O Segredo: Usamos o Tooltip (React Portal) para exibir o Menu Flutuante!
    const collapsedContent = isCollapsed ? (
      <Tooltip delayDuration={0}>
        {/* O Trigger é a div em volta do botão */}
        <TooltipTrigger asChild>
          <div className="w-full cursor-pointer">{wrappedButton}</div>
        </TooltipTrigger>

        {/* O Content flutua fora do HTML da Sidebar, evitando quebras e scrollbars! */}
        <TooltipContent
          side="right"
          sideOffset={15}
          className={
            hasSubItems
              ? `p-2 ${theme.flyoutMenu}` // Se tem submenus, fica grande
              : `border uppercase font-bold tracking-tighter text-[10px] ${isDanger ? theme.tooltipDanger : theme.tooltipNormal}` // Se não, fica como balãozinho
          }
        >
          {hasSubItems ? (
            // Desenha o Flyout Completo
            <div className="flex flex-col w-40">
              <p
                className={`text-[10px] font-bold mb-2 px-2 uppercase tracking-widest text-left ${theme.flyoutTitle}`}
              >
                {item.label}
              </p>
              <div className="flex flex-col space-y-1">
                {item.subItems!.map((sub) => (
                  <Link key={sub.label} href={sub.href}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className={`w-full justify-start text-[10px] uppercase tracking-tighter h-8 ${theme.subItemBase} ${theme.subItemHover}`}
                    >
                      <sub.icon className="mr-2 h-3.5 w-3.5" /> {sub.label}
                    </Button>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            // Desenha só o texto
            <span>{item.label}</span>
          )}
        </TooltipContent>
      </Tooltip>
    ) : (
      wrappedButton
    );

    return (
      <div key={item.label} className={isBottom ? "" : "pt-2"}>
        {collapsedContent}

        {/* Submenu Sanfona normal (Quando NÃO está colapsado) */}
        {!isCollapsed && hasSubItems && isOpen && (
          <div className="ml-9 mt-1 space-y-1 border-l border-zinc-800 pl-2">
            {item.subItems!.map((sub) => (
              <Link key={sub.label} href={sub.href}>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`w-full justify-start text-[10px] uppercase tracking-tighter h-8 ${theme.subItemBase} ${theme.subItemHover}`}
                >
                  <sub.icon className="mr-2 h-3.5 w-3.5" /> {sub.label}
                </Button>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <TooltipProvider>
      {/* Botão Mobile */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="md:hidden fixed top-4 left-4 z-[60] p-2 bg-zinc-900 border border-zinc-800 rounded-md text-white"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Tive que adicionar scrollbar-none aqui para garantir que nenhuma barra nativa apareça */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen flex flex-col transition-all duration-300 ease-in-out border-r ${theme.sidebarBackground} ${theme.sidebarBorder} ${isMobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"} ${isCollapsed ? "md:w-20" : "md:w-64"} w-64`}
      >
        {/* Cabeçalho */}
        <div className="h-20 flex items-center justify-between px-4 border-b border-zinc-800/50">
          {!isCollapsed ? (
            <Link
              href={homeLink}
              className={`text-2xl font-black tracking-widest ${theme.logoGradient}`}
            >
              MORIA
            </Link>
          ) : (
            <Link
              href={homeLink}
              className={`text-2xl font-black mx-auto ${theme.logoCollapsed}`}
            >
              M
            </Link>
          )}
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className={`hidden md:flex items-center justify-center rounded-full border border-zinc-800 p-1.5 transition-all duration-300 ${theme.collapseBtn} ${isCollapsed ? "mx-auto" : ""}`}
          >
            {isCollapsed ? (
              <ChevronRight size={16} />
            ) : (
              <ChevronLeft size={16} />
            )}
          </button>
        </div>

        {/* Perfil */}
        <div
          className={`p-6 flex flex-col items-center border-b border-zinc-800/50 transition-all ${isCollapsed ? "px-2" : ""}`}
        >
          <div
            className={`rounded-full p-1 ${theme.avatarRing} ${isCollapsed ? "h-10 w-10 mb-0" : "h-16 w-16 mb-3"}`}
          >
            <div className="h-full w-full rounded-full bg-zinc-900 flex items-center justify-center font-bold text-white uppercase text-lg">
              {userEmail.charAt(0)}
            </div>
          </div>
          {!isCollapsed && (
            <>
              <p className="text-[10px] text-zinc-400 uppercase tracking-widest font-semibold truncate w-full text-center mt-2">
                {userEmail}
              </p>
              <span
                className={`text-[9px] mt-1 px-2 py-0.5 border rounded-full uppercase tracking-widest font-bold ${theme.roleBadge}`}
              >
                {roleLabel}
              </span>
            </>
          )}
        </div>

        {/* Menus */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-6 px-3 space-y-0 scrollbar-none">
          {menuItems.map((item) => renderItem(item))}
        </nav>

        {/* Rodapé */}
        <div
          className={`p-4 border-t border-zinc-800/50 flex flex-col gap-2 ${isCollapsed ? "items-center px-2" : ""}`}
        >
          {bottomItems.map((item) => renderItem(item, true))}
        </div>
      </aside>
    </TooltipProvider>
  );
}
