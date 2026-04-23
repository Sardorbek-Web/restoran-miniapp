import { supabase } from "@/lib/supabase/client";

export async function getOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select(`
      id,
      user_id,
      total,
      status,
      order_type,
      address,
      created_at,
      order_items (
        id,
        item_name,
        quantity,
        price
      )
    `)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET ORDERS ERROR:", error);
    return [];
  }

  return data;
}