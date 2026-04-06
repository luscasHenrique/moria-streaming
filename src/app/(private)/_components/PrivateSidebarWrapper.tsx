"use client";

import DynamicTvSidebar from "@/components/ui-custom/DynamicTvSidebar";
import { privateMenuItems, privateBottomItems } from "./private.menu";
import { adminNeonTheme } from "@/config/sidebar-themes";
import { useLogout } from "@/hooks/useLogout";

interface PrivateSidebarWrapperProps {
  email: string; // Você pode passar o email se quiser exibir na TV, mas geralmente TVs são mais minimalistas
}

export default function PrivateSidebarWrapper({
  email,
}: PrivateSidebarWrapperProps) {
  const { handleLogout } = useLogout();

  // Mapeamos para adicionar o logout
  const finalBottomItems = privateBottomItems.map((item) => {
    if (item.label === "Sair do App") {
      return { ...item, onClick: handleLogout };
    }
    return item;
  });

  return (
    <DynamicTvSidebar
      menuItems={privateMenuItems}
      bottomItems={finalBottomItems}
      theme={adminNeonTheme} // Mantendo o Neon Steampunk!
      onLogout={handleLogout}
      homeLink="/home"
    />
  );
}
