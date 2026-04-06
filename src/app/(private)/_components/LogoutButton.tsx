//src/app/(private)/_components/LogoutButton.tsx
"use client";

import { Button } from "@/components/ui/button";
import { useLogout } from "@/hooks/useLogout";

export default function LogoutButton() {
  const { handleLogout } = useLogout();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleLogout}
      className="text-zinc-400 hover:text-white hover:bg-zinc-800"
    >
      Sair
    </Button>
  );
}
