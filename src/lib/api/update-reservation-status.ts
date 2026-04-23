import { supabase } from "@/lib/supabase/client";
import { sendTelegramMessage } from "@/lib/telegram/send-message";

type ReservationStatus = "pending" | "confirmed" | "cancelled";

function getStatusLabel(status: ReservationStatus) {
  switch (status) {
    case "pending":
      return "Kutilmoqda";
    case "confirmed":
      return "Tasdiqlandi";
    case "cancelled":
      return "Bekor qilindi";
    default:
      return status;
  }
}

export async function updateReservationStatus(
  reservationId: string,
  status: ReservationStatus,
) {
  const { data, error } = await supabase
    .from("reservations")
    .update({ status })
    .eq("id", reservationId)
    .select()
    .single();

  if (error) {
    console.error("UPDATE RESERVATION STATUS ERROR:", error);
    throw error;
  }

  await sendTelegramMessage(`
🔄 <b>BRON STATUSI YANGILANDI</b>

🧾 ID: ${data.id}
📌 Status: <b>${getStatusLabel(status)}</b>
📆 Sana: ${data.reservation_date}
⏰ Vaqt: ${data.reservation_time}
👥 Odam: ${data.guests}
`.trim());

  return data;
}