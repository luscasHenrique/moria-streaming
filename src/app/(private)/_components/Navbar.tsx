//src/app/(private)/_components/Navbar.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import LogoutButton from "./LogoutButton";
import { getNavbarData } from "./_actions/navbar.actions";

export default async function Navbar() {
  // Chamamos a Action que faz o trabalho sujo no servidor
  const { user, role } = await getNavbarData();

  return (
    <nav className="w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Lado Esquerdo: Logo e Links */}
        <div className="flex items-center gap-8">
          <Link
            href="/home"
            className="text-2xl font-bold text-white tracking-widest"
          >
            MORIÁ
          </Link>
          <div className="hidden md:flex items-center gap-6 text-sm text-zinc-400 font-medium">
            <Link href="/home" className="hover:text-white transition-colors">
              Início
            </Link>
            <Link href="/home" className="hover:text-white transition-colors">
              Filmes
            </Link>
            <Link href="/home" className="hover:text-white transition-colors">
              Séries
            </Link>
          </div>
        </div>

        {/* Lado Direito: Acesso Restrito e Perfil */}
        <div className="flex items-center gap-4">
          {(role === "admin" || role === "creator") && (
            <Link href="/admin">
              <Button
                variant="outline"
                size="sm"
                className="border-indigo-600 text-indigo-400 hover:bg-indigo-600 hover:text-white"
              >
                Painel {role === "admin" ? "Admin" : "Creator"}
              </Button>
            </Link>
          )}

          {/* Avatar */}
          <div className="h-9 w-9 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center text-sm font-bold text-white uppercase cursor-pointer hover:border-zinc-500 transition-colors">
            {user?.email?.charAt(0) || "?"}
          </div>

          <LogoutButton />
        </div>
      </div>
    </nav>
  );
}
