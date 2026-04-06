//src/app/(private)/_components/_actions/navbar.actions.ts

import { createClient } from "@/utils/supabase/server";

export async function getNavbarData() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let role = "user";
  if (user) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", user.id)
      .single();

    if (profile) role = profile.role;
  }

  return { user, role };
}
