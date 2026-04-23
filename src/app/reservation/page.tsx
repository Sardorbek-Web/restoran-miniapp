"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  MessageSquare,
  Users,
} from "lucide-react";
import LanguageSwitcher from "@/components/common/language-switcher";
import { useTelegramUser } from "@/hooks/use-telegram-user";
import { createReservation } from "@/lib/api/create-reservation";
import { useLanguage } from "@/components/providers/language-provider";

export default function ReservationPage() {
  const { user, loading } = useTelegramUser();
  const { language } = useLanguage();

  const [reservationDate, setReservationDate] = useState("");
  const [reservationTime, setReservationTime] = useState("19:00");
  const [guests, setGuests] = useState(2);
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [successId, setSuccessId] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!user?.id) {
      alert(language === "uz" ? "User topilmadi" : "Пользователь не найден");
      return;
    }

    if (!reservationDate || !reservationTime) {
      alert(
        language === "uz"
          ? "Sana va vaqtni kiriting"
          : "Укажите дату и время",
      );
      return;
    }

    try {
      setSubmitting(true);
      setSuccessId(null);

      const result = await createReservation({
        userId: user.id,
        reservationDate,
        reservationTime,
        guests,
        note,
      });

      setSuccessId(result.id);
      setReservationDate("");
      setReservationTime("19:00");
      setGuests(2);
      setNote("");
    } catch (error: any) {
      console.error("RESERVATION PAGE ERROR:", error);
      alert(error?.message || "Bron yaratilmadi");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#09090B] text-white">
        <div className="mx-auto max-w-md px-4 pb-24 pt-4">
          <div className="mb-5 h-11 w-full animate-pulse rounded-2xl bg-white/[0.04]" />
          <div className="space-y-4 rounded-[24px] border border-white/10 bg-[#121216] p-4">
            <div className="h-20 animate-pulse rounded-2xl bg-white/[0.04]" />
            <div className="h-20 animate-pulse rounded-2xl bg-white/[0.04]" />
            <div className="h-24 animate-pulse rounded-2xl bg-white/[0.04]" />
            <div className="h-28 animate-pulse rounded-2xl bg-white/[0.04]" />
            <div className="h-14 animate-pulse rounded-2xl bg-white/[0.04]" />
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto max-w-md px-4 pb-24 pt-4">
        <header className="mb-5 flex items-center justify-between">
          <Link
            href="/"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <h1 className="text-lg font-semibold">
            {language === "uz" ? "Bron qilish" : "Бронирование"}
          </h1>

          <LanguageSwitcher />
        </header>

        {successId && (
          <div className="mb-4 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-4 text-emerald-300">
            <p className="text-sm font-medium">
              {language === "uz"
                ? "Bron muvaffaqiyatli yaratildi"
                : "Бронь успешно создана"}
            </p>
            <p className="mt-1 text-xs opacity-80">ID: {successId}</p>
          </div>
        )}

        <section className="space-y-4 rounded-[24px] border border-white/10 bg-[#121216] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)]">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
              <CalendarDays className="h-4 w-4" />
              {language === "uz" ? "Sana" : "Дата"}
            </div>
            <input
              type="date"
              value={reservationDate}
              onChange={(e) => setReservationDate(e.target.value)}
              className="w-full bg-transparent text-white outline-none"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
              <Clock3 className="h-4 w-4" />
              {language === "uz" ? "Vaqt" : "Время"}
            </div>
            <input
              type="time"
              value={reservationTime}
              onChange={(e) => setReservationTime(e.target.value)}
              className="w-full bg-transparent text-white outline-none"
            />
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-3 flex items-center gap-2 text-sm text-zinc-400">
              <Users className="h-4 w-4" />
              {language === "uz" ? "Odamlar soni" : "Количество гостей"}
            </div>

            <div className="flex items-center justify-between">
              <button
                onClick={() => setGuests((prev) => Math.max(1, prev - 1))}
                className="rounded-xl bg-white/[0.05] px-4 py-2"
              >
                -
              </button>

              <span className="text-lg font-semibold">{guests}</span>

              <button
                onClick={() => setGuests((prev) => prev + 1)}
                className="rounded-xl bg-violet-500 px-4 py-2"
              >
                +
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
            <div className="mb-2 flex items-center gap-2 text-sm text-zinc-400">
              <MessageSquare className="h-4 w-4" />
              {language === "uz" ? "Izoh" : "Комментарий"}
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              placeholder={
                language === "uz"
                  ? "Masalan: oyna yonida stol"
                  : "Например: стол у окна"
              }
              className="w-full resize-none bg-transparent text-white outline-none placeholder:text-zinc-500"
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="w-full rounded-2xl bg-violet-500 py-4 text-sm font-medium disabled:opacity-60"
          >
            {submitting
              ? language === "uz"
                ? "Yuborilmoqda..."
                : "Отправка..."
              : language === "uz"
              ? "Bron qilish"
              : "Забронировать"}
          </button>
        </section>
      </div>
    </main>
  );
}