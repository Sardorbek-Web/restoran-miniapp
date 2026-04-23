import { supabase } from "@/lib/supabase/client";

export async function getUserReservations(userId: number) {
  const { data, error } = await supabase
    .from("reservations")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET USER RESERVATIONS ERROR:", error);
    return [];
  }

  return data;
}