import { supabase } from "@/lib/supabase/client";

export async function getUserOrders(userId: number) {
  const { data, error } = await supabase
    .from("orders")
    .select(`
      id,
      total,
      status,
      order_type,
      payment_method,
      address,
      created_at,
      order_items (
        id,
        item_name,
        quantity,
        price
      )
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("GET USER ORDERS ERROR:", error);
    return [];
  }

  return data;
}