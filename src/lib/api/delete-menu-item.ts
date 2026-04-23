import { supabase } from "@/lib/supabase/client";

export async function deleteMenuItem(id: string) {
  const { error } = await supabase.from("menu").delete().eq("id", id);

  if (error) {
    console.error("DELETE MENU ITEM ERROR:", error);
    throw error;
  }

  return true;
}