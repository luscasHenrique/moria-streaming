//src/app/(admin)/_components/AdminSidebarWrapper.tsx
"use client";

import DynamicSidebar from "@/components/ui-custom/DynamicSidebar";
import { adminMenuItems, adminBottomItems } from "./admin.menu";
import { adminNeonTheme } from "@/config/sidebar-themes";
import { useLogout } from "@/hooks/useLogout";

interface AdminSidebarWrapperProps {
  email: string;
}

export default function AdminSidebarWrapper({
  email,
}: AdminSidebarWrapperProps) {
  // Como este componente é "use client", podemos usar os Hooks livremente aqui!
  const { handleLogout } = useLogout();

  // Mapeamos os itens do rodapé para anexar a função de logout real ao botão "Sair"
  const finalBottomItems = adminBottomItems.map((item) => {
    if (item.label === "Sair") {
      return { ...item, onClick: handleLogout };
    }
    return item;
  });

  return (
    <DynamicSidebar
      userEmail={email}
      roleLabel="Administrador"
      menuItems={adminMenuItems}
      bottomItems={finalBottomItems} // <-- MUDANÇA AQUI: Passamos a nova lista com a função injetada!
      theme={adminNeonTheme}
      onLogout={handleLogout}
      homeLink="/admin"
    />
  );
}
