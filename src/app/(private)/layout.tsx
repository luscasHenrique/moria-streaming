// src/app/(private)/layout.tsx
import { getUserSession } from "@/actions/auth.actions";
import PrivateSidebarWrapper from "./_components/PrivateSidebarWrapper";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Buscamos a sessão (sempre vinda do servidor)
  const { user, role } = await getUserSession();
  const email = user?.email || "Assinante";

  return (
    <div className="flex min-h-screen bg-black text-white overflow-hidden relative">
      {/* A SOLUÇÃO: Adicionamos uma 'key'. 
        Ao usar o ID do usuário + a Role, garantimos que sempre que 
        houver uma navegação, o React verifique se este componente 
        ainda é válido ou se precisa ser reconstruído com os dados novos.
      */}
      <PrivateSidebarWrapper
        key={`${user?.id}-${role}`}
        email={email}
        role={role}
      />

      <main className="flex-1 w-full pl-24 pb-10 overflow-y-auto h-screen scrollbar-none">
        <div className="max-w-7xl mx-auto w-full">{children}</div>
      </main>
    </div>
  );
}
