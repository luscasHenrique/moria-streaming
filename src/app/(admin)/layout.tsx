//src/app/(admin)/layout.tsx
import { getUserSession } from "@/actions/auth.actions";
import AdminSidebarWrapper from "./_components/AdminSidebarWrapper";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Buscamos os dados no servidor
  const { user } = await getUserSession();
  const email = user?.email || "Admin Desconhecido";

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* Chamamos o nosso novo Wrapper passando apenas o texto do e-mail */}
      <AdminSidebarWrapper email={email} />

      <main className="flex-1 overflow-y-auto p-4 md:p-8 relative">
        <div className="pointer-events-none absolute top-0 right-0 h-[30rem] w-[30rem] rounded-full bg-cyan-900/10 blur-[100px] -z-10" />

        <div className="max-w-7xl mx-auto w-full pt-14 md:pt-0">{children}</div>
      </main>
    </div>
  );
}
