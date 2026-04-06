import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

// Configuramos a nova fonte Space Grotesk
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Moriá Streaming",
  description: "Plataforma de streaming Neon Steampunk",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      // Aplicamos a fonte e mantemos o h-full antialiased
      className={`${spaceGrotesk.className} h-full antialiased`}
    >
      <body
        className="min-h-full flex flex-col bg-black text-white"
        suppressHydrationWarning
      >
        {children}

        {/* Nosso Toaster de notificações intacto */}
        <Toaster theme="dark" />
      </body>
    </html>
  );
}
