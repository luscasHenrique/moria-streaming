// src/actions/auth.actions.ts
"use server";

import { createClient } from "@/utils/supabase/server";

export async function getUserSession() {
  const supabase = await createClient();

  // 1. Pega os dados básicos (email, id)
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { user: null, role: "user" }; // Retorna role padrão se der erro
  }

  // 2. Busca o perfil do usuário na SUA tabela "profiles"
  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  // 3. Retorna o usuário E a role extraída do banco
  return {
    user,
    role: profile?.role || "user",
  };
}
