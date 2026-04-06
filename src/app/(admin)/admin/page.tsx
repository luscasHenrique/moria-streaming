//src/app/(admin)/page.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Film, HardDrive } from "lucide-react";

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Título da Página */}
      <div>
        <h1 className="text-3xl md:text-4xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.3)]">
          DASHBOARD
        </h1>
        <p className="text-zinc-400 mt-2 text-sm uppercase tracking-widest font-semibold">
          Visão geral do sistema
        </p>
      </div>

      {/* Cards de Métricas (Por enquanto com dados visuais) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card de Usuários */}
        <Card className="border border-cyan-500/20 bg-black/40 backdrop-blur-md shadow-[0_0_15px_rgba(6,182,212,0.1)]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-cyan-100/70 uppercase tracking-wider">
              Total de Usuários
            </CardTitle>
            <Users className="h-5 w-5 text-cyan-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-white">3</div>
          </CardContent>
        </Card>

        {/* Card de Conteúdos */}
        <Card className="border border-purple-500/20 bg-black/40 backdrop-blur-md shadow-[0_0_15px_rgba(168,85,247,0.1)]">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-purple-100/70 uppercase tracking-wider">
              Conteúdos Sincronizados
            </CardTitle>
            <Film className="h-5 w-5 text-purple-400" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-black text-white">0</div>
          </CardContent>
        </Card>

        {/* Card do Google Drive */}
        <Card className="border border-zinc-700/50 bg-black/40 backdrop-blur-md">
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
              Status do Drive
            </CardTitle>
            <HardDrive className="h-5 w-5 text-zinc-500" />
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-zinc-600 uppercase tracking-widest">
              Desconectado
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
