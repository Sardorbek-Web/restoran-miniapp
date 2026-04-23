"use client";

import { useEffect, useState } from "react";
import type { TelegramMiniAppUser } from "@/types/telegram";
import { getTelegramUser } from "@/lib/telegram/get-telegram-user";
import { saveUser } from "@/lib/api/save-user";

const fallbackUser: TelegramMiniAppUser = {
  id: 1,
  first_name: "Ali",
  last_name: "Komilov",
  username: "alikomilov",
  language_code: "uz",
};

export function useTelegramUser() {
  const [user, setUser] = useState<TelegramMiniAppUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      try {
        if (typeof window !== "undefined") {
          window.Telegram?.WebApp?.ready?.();
          window.Telegram?.WebApp?.expand?.();
        }

        const tgUser = getTelegramUser();
        const finalUser = tgUser ?? fallbackUser;

        setUser(finalUser);

        if (finalUser) {
          await saveUser(finalUser);
        }
      } catch (error) {
        console.error("TELEGRAM USER INIT ERROR:", error);
        setUser(fallbackUser);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  return { user, loading };
}