"use client";

import { useState } from "react";
import { useLogin } from "@/hooks/useLogin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff } from "lucide-react"; // Importamos os ícones mágicos!
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function LoginPage() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    loading,
    handleLogin,
    handleSignUp,
  } = useLogin();

  // Estado visual apenas para esta tela (Mostrar/Esconder Senha)
  const [showPassword, setShowPassword] = useState(false);

  return (
    // Fundo Preto Profundo com Efeitos Neon (Orbs desfocados ao fundo)
    <div className="relative flex min-h-screen items-center justify-center bg-black p-4 overflow-hidden">
      {/* Orb Neon Purple - Topo Esquerda */}
      <div className="pointer-events-none absolute -left-[10%] -top-[10%] h-[40rem] w-[40rem] rounded-full bg-purple-900/20 blur-[120px]" />

      {/* Orb Neon Cyan - Base Direita */}
      <div className="pointer-events-none absolute -bottom-[10%] -right-[10%] h-[40rem] w-[40rem] rounded-full bg-cyan-900/20 blur-[120px]" />

      {/* Card Principal - Efeito Vidro (Backdrop Blur) e Borda Neon suave */}
      <Card className="relative z-10 w-full max-w-md border border-purple-500/30 bg-black/60 text-zinc-100 shadow-[0_0_30px_rgba(168,85,247,0.15)] backdrop-blur-xl">
        <CardHeader className="space-y-3 text-center pb-8">
          <CardTitle className="text-4xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]">
            MORIÁ
          </CardTitle>
          <CardDescription className="text-zinc-400 uppercase tracking-widest text-xs font-semibold">
            Acesso Restrito
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-5" onSubmit={handleLogin}>
            {/* Input E-mail */}
            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-cyan-100/70 text-xs uppercase tracking-wider font-semibold"
              >
                E-mail
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                className="h-12 border-zinc-800 bg-zinc-900/50 text-white placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500 transition-all"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            {/* Input Senha */}
            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-cyan-100/70 text-xs uppercase tracking-wider font-semibold"
              >
                Senha
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  // A mágica acontece aqui: alterna entre text e password
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="h-12 border-zinc-800 bg-zinc-900/50 text-white placeholder:text-zinc-600 focus-visible:ring-1 focus-visible:ring-purple-500 focus-visible:border-purple-500 transition-all pr-10"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                {/* Botão do Olho */}
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-cyan-400 transition-colors focus:outline-none"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <div className="flex flex-col gap-4 pt-6">
              {/* Botão Entrar - Gradiente Cyan/Purple com Sombra Glow */}
              <Button
                type="submit"
                disabled={loading}
                className="h-12 w-full border-none bg-gradient-to-r from-cyan-600 to-purple-600 text-white text-base font-semibold shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] hover:from-cyan-500 hover:to-purple-500 transition-all duration-300"
              >
                {loading ? "Acessando o Sistema..." : "Entrar"}
              </Button>

              {/* Botão Criar Conta - Outline Cyan Glow */}
              <Button
                type="button"
                onClick={handleSignUp}
                disabled={loading}
                variant="outline"
                className="h-12 w-full border border-cyan-500/40 bg-transparent text-cyan-400 text-sm hover:bg-cyan-950/30 hover:text-cyan-300 hover:shadow-[0_0_15px_rgba(6,182,212,0.2)] transition-all duration-300"
              >
                Criar nova conta
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
