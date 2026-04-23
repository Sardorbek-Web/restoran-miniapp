import type { TelegramMiniAppUser } from "@/types/telegram";

export function getTelegramUser(): TelegramMiniAppUser | null {
  if (typeof window === "undefined") return null;

  const telegram = window.Telegram?.WebApp;
  const user = telegram?.initDataUnsafe?.user;

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    first_name: user.first_name,
    last_name: user.last_name,
    username: user.username,
    language_code: user.language_code,
    photo_url: user.photo_url,
  };
}