import { supabase } from "@/lib/supabase/client";

export async function getUserRole(userId: number) {
  const { data, error } = await supabase
    .from("users")
    .select("role")
    .eq("id", userId)
    .maybeSingle();

  if (error) {
    console.error("GET USER ROLE ERROR:", error);
    return "customer";
  }

  return data?.role ?? "customer";
}