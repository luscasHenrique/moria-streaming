// src/app/(private)/layout.tsx
import { getUserSession } from "@/actions/auth.actions"; // Nossa nova Action Global!
import PrivateSidebarWrapper from "./_components/PrivateSidebarWrapper";

export default async function PrivateLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // 1. Buscamos o usuário de forma global e segura no servidor
  const { user } = await getUserSession();
  const email = user?.email || "Assinante";

  return (
    // Fundo totalmente preto (vibe de Cinema/TV)
    <div className="flex min-h-screen bg-black text-white overflow-hidden relative">
      {/* 2. Injetamos o nosso Menu de TV passando o email */}
      <PrivateSidebarWrapper email={email} />

      {/* 3. Área de Conteúdo
          Como o menu da TV é "fixed" (flutua por cima da tela) e tem 24 unidades de largura 
          quando recolhido (w-24), nós colocamos um pl-24 (padding-left) aqui.
          Assim, os seus filmes e séries não ficam escondidos atrás dos ícones!
      */}
      <main className="flex-1 w-full pl-24 pb-10 overflow-y-auto h-screen scrollbar-none">
        {children}
      </main>
    </div>
  );
}
