//src/app/(private)/_components/private.menu.ts
import { Search, Home, Tv, Film, Plus, User, LogOut } from "lucide-react";
import { SidebarItemType } from "@/types/sidebar";

export const privateMenuItems: SidebarItemType[] = [
  { label: "Buscar", icon: Search, href: "/home/search" },
  { label: "Início", icon: Home, href: "/home" },
  { label: "Séries", icon: Tv, href: "/home/series" },
  { label: "Filmes", icon: Film, href: "/home/movies" },
  { label: "Minha Lista", icon: Plus, href: "/home/my-list" },
];

export const privateBottomItems: SidebarItemType[] = [
  { label: "Minha Conta", icon: User, href: "/home/account" },
  { label: "Sair do App", icon: LogOut, variant: "danger" },
];
