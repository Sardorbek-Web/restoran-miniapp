import { supabase } from "@/lib/supabase/client";
import { sendTelegramMessage } from "@/lib/telegram/send-message";

type OrderStatus = "pending" | "accepted" | "preparing" | "delivered";

function getStatusLabel(status: OrderStatus) {
  switch (status) {
    case "pending":
      return "Kutilmoqda";
    case "accepted":
      return "Qabul qilindi";
    case "preparing":
      return "Tayyorlanmoqda";
    case "delivered":
      return "Yetkazildi";
    default:
      return status;
  }
}

export async function updateOrderStatus(
  orderId: string,
  status: OrderStatus,
) {
  const { data, error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", orderId)
    .select()
    .single();

  if (error) {
    console.error("UPDATE ORDER STATUS ERROR:", error);
    throw error;
  }

  await sendTelegramMessage(`
🔄 <b>BUYURTMA STATUSI YANGILANDI</b>

🧾 ID: ${data.id}
📌 Yangi status: <b>${getStatusLabel(status)}</b>
💰 Summa: ${Number(data.total).toLocaleString("ru-RU")} so‘m
🚚 Turi: ${data.order_type}
📍 Manzil: ${data.address ?? "-"}
`.trim());

  return data;
}