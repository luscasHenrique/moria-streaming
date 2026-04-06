//src/hooks/useLogout.ts
import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export function useLogout() {
  const router = useRouter();
  const supabase = createClient();

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  }

  return { handleLogout };
}
