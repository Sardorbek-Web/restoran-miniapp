import { supabase } from "@/lib/supabase/client";
import { TelegramMiniAppUser } from "@/types/telegram";

export async function saveUser(user: TelegramMiniAppUser) {
  const { data: existingUser } = await supabase
    .from("users")
    .select("id, role")
    .eq("id", user.id)
    .maybeSingle();

  const role = existingUser?.role ?? "customer";

  const { data, error } = await supabase
    .from("users")
    .upsert({
      id: user.id,
      first_name: user.first_name,
      last_name: user.last_name ?? null,
      username: user.username ?? null,
      language_code: user.language_code ?? null,
      role,
    })
    .select()
    .single();

  if (error) {
    console.error("USER SAVE ERROR:", error);
    throw error;
  }

  return data;
}