import { supabase } from "@/lib/supabase/client";
import { sendTelegramMessage } from "@/lib/telegram/send-message";

type CreateReservationInput = {
  userId: number;
  reservationDate: string;
  reservationTime: string;
  guests: number;
  note?: string;
};

export async function createReservation(input: CreateReservationInput) {
  const { data, error } = await supabase
    .from("reservations")
    .insert({
      user_id: input.userId,
      reservation_date: input.reservationDate,
      reservation_time: input.reservationTime,
      guests: input.guests,
      status: "pending",
      note: input.note ?? null,
    })
    .select()
    .single();

  if (error) {
    console.error("CREATE RESERVATION ERROR:", error);
    throw error;
  }

  await sendTelegramMessage(`
📅 <b>YANGI BRON</b>

🧾 ID: ${data.id}
👤 User ID: ${input.userId}
📆 Sana: ${input.reservationDate}
⏰ Vaqt: ${input.reservationTime}
👥 Odam: ${input.guests}
📝 Izoh: ${input.note ?? "-"}
`.trim());

  return data;
}