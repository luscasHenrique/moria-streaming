// src/actions/auth.actions.ts
"use server";

// Importe aqui a sua configuração do banco (ex: Supabase, Firebase, NextAuth, etc.)
// Exemplo (ajuste para a sua importação real que estava no sidebar.actions.ts):
import { createClient } from "@/utils/supabase/server";

export async function getUserSession() {
  // Ajuste o código abaixo para ser exatamente a lógica que você
  // já usava no seu arquivo antigo (sidebar.actions.ts)
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { user: null };
  }

  return { user };
}
