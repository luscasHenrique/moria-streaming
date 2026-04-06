"use client";

import DynamicTvSidebar from "@/components/ui-custom/DynamicTvSidebar";
import { privateMenuItems, privateBottomItems } from "./private.menu";
import { adminNeonTheme } from "@/config/sidebar-themes";
import { useLogout } from "@/hooks/useLogout";
import { ShieldAlert } from "lucide-react";

interface PrivateSidebarWrapperProps {
  email: string;
  role: string;
}

export default function PrivateSidebarWrapper({
  email,
  role,
}: PrivateSidebarWrapperProps) {
  const { handleLogout } = useLogout();

  const isAdminOrCreator = role === "admin" || role === "creator";

  let finalBottomItems = [...privateBottomItems];

  if (isAdminOrCreator) {
    finalBottomItems.unshift({
      label: "Painel Admin",
      icon: ShieldAlert,
      href: "/admin",
    });
  }

  finalBottomItems = finalBottomItems.map((item) => {
    if (item.label === "Sair do App") {
      return { ...item, onClick: handleLogout };
    }
    return item;
  });

  return (
    <DynamicTvSidebar
      userEmail={email} // <-- REPASSANDO A PROP AQUI!
      menuItems={privateMenuItems}
      bottomItems={finalBottomItems}
      theme={adminNeonTheme}
      onLogout={handleLogout}
      homeLink="/home"
    />
  );
}
