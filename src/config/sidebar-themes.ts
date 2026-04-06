//src/config/sidebar-themes.ts
import { SidebarTheme } from "@/types/sidebar";

// TEMA 1: O nosso Neon Steampunk (Admin)
export const adminNeonTheme: SidebarTheme = {
  sidebarBackground: "bg-zinc-950",
  sidebarBorder:
    "border-purple-500/20 shadow-[5px_0_30px_rgba(6,182,212,0.05)]",
  logoGradient:
    "text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_8px_rgba(168,85,247,0.4)]",
  logoCollapsed: "text-cyan-400",
  collapseBtn:
    "text-zinc-500 hover:text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10",
  avatarRing:
    "bg-gradient-to-tr from-cyan-600 to-purple-600 shadow-[0_0_15px_rgba(6,182,212,0.3)]",
  roleBadge: "text-cyan-400 border-cyan-500/30 bg-cyan-950/30",

  itemBase: "text-zinc-400",
  itemHover: "hover:text-cyan-400 hover:bg-cyan-950/20",
  itemActive: "bg-cyan-950/30 text-cyan-400 border border-cyan-500/20",

  subItemBase: "text-zinc-500",
  subItemHover: "hover:text-white hover:bg-zinc-900",
  chevronOpen: "text-cyan-400",

  dangerBase: "text-red-500/80",
  dangerHover: "hover:text-red-400 hover:bg-red-950/30",

  tooltipNormal: "bg-zinc-900 border-cyan-500/30 text-cyan-400",
  tooltipDanger: "bg-zinc-900 border-red-500/30 text-red-500",

  flyoutMenu:
    "bg-zinc-950 border-cyan-500/30 shadow-[5px_5px_20px_rgba(6,182,212,0.1)]",
  flyoutTitle: "text-cyan-400",
};

// TEMA 2: Exemplo de um Tema Simples para Usuários Padrão (Sem Neon)
export const userClassicTheme: SidebarTheme = {
  sidebarBackground: "bg-black",
  sidebarBorder: "border-zinc-800",
  logoGradient: "text-white",
  logoCollapsed: "text-white",
  collapseBtn: "text-zinc-500 hover:text-white hover:bg-zinc-800",
  avatarRing: "bg-zinc-800",
  roleBadge: "text-zinc-400 border-zinc-700 bg-zinc-900",
  itemBase: "text-zinc-400",
  itemHover: "hover:text-white hover:bg-zinc-900",
  itemActive: "bg-zinc-900 text-white border-l-2 border-red-600",
  subItemBase: "text-zinc-500",
  subItemHover: "hover:text-white hover:bg-zinc-900",
  chevronOpen: "text-white",
  dangerBase: "text-red-500/80",
  dangerHover: "hover:text-red-400 hover:bg-red-950/30",
  tooltipNormal: "bg-zinc-900 border-zinc-700 text-white",
  tooltipDanger: "bg-zinc-900 border-red-900 text-red-500",
  flyoutMenu: "bg-zinc-950 border-zinc-800",
  flyoutTitle: "text-zinc-400",
};
