// src/app/(admin)/_components/admin.menu.ts
import {
  LayoutDashboard,
  Settings,
  Users,
  Film,
  FolderSync,
  LogOut,
  Power,
} from "lucide-react";
import { SidebarItemType } from "@/types/sidebar";

export const adminMenuItems: SidebarItemType[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/admin",
  },
  {
    label: "Gerenciar",
    icon: Settings,
    subItems: [
      { label: "Usuários", href: "/admin/users", icon: Users },
      { label: "Conteúdos", href: "/admin/content", icon: Film },
      { label: "Sincronizar Drive", href: "/admin/drive", icon: FolderSync },
    ],
  },
];

export const adminBottomItems: SidebarItemType[] = [
  {
    label: "Streaming",
    icon: LogOut,
    href: "/home",
    // Embora o botão de voltar não seja "perigoso", você pode escolher
    // se quer ele com a cor do tema normal ou não. Vamos deixar normal aqui.
  },
  {
    label: "Sair",
    icon: Power, // Ícone de desligar/deslogar
    variant: "danger", // Isso ativa o visual vermelho do tema
    // O onClick será injetado no Wrapper
  },
];
