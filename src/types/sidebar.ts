//src/types/sidebar.ts
import { ElementType } from "react";

export interface SidebarSubItem {
  label: string;
  href: string;
  icon: ElementType;
}

export interface SidebarItemType {
  label: string;
  icon: ElementType;
  href?: string;
  onClick?: () => void;
  subItems?: SidebarSubItem[];
  // NOVA REGRA: Define se o botão é normal ou vermelho (Sair/Deletar)
  variant?: "default" | "danger";
}

// NOVA REGRA: A estrutura de um Tema de Cores do Menu
export interface SidebarTheme {
  sidebarBackground: string;
  sidebarBorder: string;
  logoGradient: string;
  logoCollapsed: string;
  collapseBtn: string;
  avatarRing: string;
  roleBadge: string;

  itemBase: string;
  itemHover: string;
  itemActive: string;

  subItemBase: string;
  subItemHover: string;
  chevronOpen: string;

  dangerBase: string;
  dangerHover: string;

  tooltipNormal: string;
  tooltipDanger: string;

  flyoutMenu: string;
  flyoutTitle: string;
}
