//src/app/(public)/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 text-white gap-6">
      <h1 className="text-5xl font-bold">Moriá Streaming</h1>
      <p className="text-zinc-400">Sua plataforma privada de conteúdos.</p>
      <Link href="/login">
        <Button className="bg-indigo-600 hover:bg-indigo-700">
          Entrar na Conta
        </Button>
      </Link>
    </div>
  );
}
