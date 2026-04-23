export async function setTelegramMenuButton() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!token || !appUrl) {
    throw new Error(
      "TELEGRAM_BOT_TOKEN yoki NEXT_PUBLIC_APP_URL topilmadi",
    );
  }

  const response = await fetch(
    `https://api.telegram.org/bot${token}/setChatMenuButton`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        menu_button: {
          type: "web_app",
          text: "🍽 Open App",
          web_app: {
            url: appUrl,
          },
        },
      }),
    },
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data?.description || "Menu button o‘rnatilmadi");
  }

  return data;
}