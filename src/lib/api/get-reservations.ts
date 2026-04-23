import { supabase } from "@/lib/supabase/client";

export async function getReservations() {
  const { data, error } = await supabase
    .from("reservations")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET RESERVATIONS ERROR:", error);
    return [];
  }

  return data;
}