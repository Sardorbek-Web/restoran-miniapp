export async function sendWebAppButton() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!token || !chatId || !appUrl) {
    throw new Error(
      "TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID yoki NEXT_PUBLIC_APP_URL topilmadi",
    );
  }

  const response = await fetch(
    `https://api.telegram.org/bot${token}/sendMessage`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text: `🍽 <b>Bozorcha Mini App</b>

Premium restoran ilovasini ochish uchun tugmani bosing.

• Menu
• Order
• Reservation
• Admin panel`,
        parse_mode: "HTML",
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: "✨ Mini Appni ochish",
                web_app: {
                  url: appUrl,
                },
              },
            ],
            [
              {
                text: "📋 Admin panel",
                web_app: {
                  url: `${appUrl}/admin`,
                },
              },
            ],
          ],
        },
      }),
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.description || "Telegram button yuborilmadi");
  }

  return data;
}