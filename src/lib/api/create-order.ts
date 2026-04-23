import { supabase } from "@/lib/supabase/client";
import { sendTelegramMessage } from "@/lib/telegram/send-message";

type CreateOrderInput = {
  userId: number;
  total: number;
  orderType: "delivery" | "pickup";
  address?: string;
  paymentMethod?: "cash";
  items: {
    menuId?: string;
    itemName: string;
    quantity: number;
    price: number;
  }[];
};

export async function createOrder(input: CreateOrderInput) {
  const paymentMethod = input.paymentMethod ?? "cash";

  const { data: order, error: orderError } = await supabase
    .from("orders")
    .insert({
      user_id: input.userId,
      total: input.total,
      status: "pending",
      order_type: input.orderType,
      payment_method: paymentMethod,
      address: input.address ?? null,
    })
    .select()
    .single();

  if (orderError) {
    console.error("ORDER CREATE ERROR:", orderError);
    throw orderError;
  }

  const orderItemsPayload = input.items.map((item) => ({
    order_id: order.id,
    menu_id: item.menuId ?? null,
    item_name: item.itemName,
    quantity: item.quantity,
    price: item.price,
  }));

  const { error: itemsError } = await supabase
    .from("order_items")
    .insert(orderItemsPayload);

  if (itemsError) {
    console.error("ORDER ITEMS CREATE ERROR:", itemsError);
    throw itemsError;
  }

  const itemsText = input.items
    .map(
      (item) =>
        `• ${item.itemName} x${item.quantity} = ${(
          item.price * item.quantity
        ).toLocaleString("ru-RU")} so‘m`,
    )
    .join("\n");

  await sendTelegramMessage(`
🆕 <b>YANGI BUYURTMA</b>

🧾 ID: ${order.id}
👤 User ID: ${input.userId}
💰 Summa: ${input.total.toLocaleString("ru-RU")} so‘m
🚚 Turi: ${input.orderType}
💵 To‘lov: ${paymentMethod === "cash" ? "Naqd" : paymentMethod}

📍 Manzil:
${input.address ?? "-"}

🍽 Mahsulotlar:
${itemsText}
`.trim());

  return order;
}