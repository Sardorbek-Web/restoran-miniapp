"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, Clock3, Users } from "lucide-react";
import { useTelegramUser } from "@/hooks/use-telegram-user";
import { getUserReservations } from "@/lib/api/get-user-reservations";
import LanguageSwitcher from "@/components/common/language-switcher";
import { useLanguage } from "@/components/providers/language-provider";

type Reservation = {
  id: string;
  reservation_date: string;
  reservation_time: string;
  guests: number;
  status: string;
  note: string | null;
  created_at: string;
};

function getStatusLabel(status: string, language: string) {
  const uz: Record<string, string> = {
    pending: "Kutilmoqda",
    confirmed: "Tasdiqlandi",
    cancelled: "Bekor qilindi",
  };

  const ru: Record<string, string> = {
    pending: "Ожидается",
    confirmed: "Подтверждено",
    cancelled: "Отменено",
  };

  return language === "uz" ? uz[status] ?? status : ru[status] ?? status;
}

function getStatusStyle(status: string) {
  switch (status) {
    case "pending":
      return "border-amber-400/20 bg-amber-500/15 text-amber-300";
    case "confirmed":
      return "border-emerald-400/20 bg-emerald-500/15 text-emerald-300";
    case "cancelled":
      return "border-red-400/20 bg-red-500/15 text-red-300";
    default:
      return "border-zinc-400/20 bg-zinc-500/15 text-zinc-300";
  }
}

export default function MyReservationsPage() {
  const { user } = useTelegramUser();
  const { language } = useLanguage();

  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;

      try {
        setLoading(true);
        const data = await getUserReservations(user.id);
        setReservations((data as Reservation[]) ?? []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [user]);

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto w-full max-w-md px-4 pb-16 pt-4">
        <header className="mb-5 flex items-center justify-between">
          <Link
            href="/profile"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <h1 className="text-lg font-semibold">
            {language === "uz" ? "Bronlarim" : "Мои брони"}
          </h1>

          <LanguageSwitcher />
        </header>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-[24px] bg-white/[0.04]"
              />
            ))}
          </div>
        ) : reservations.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-[#121216] px-5 py-14 text-center text-zinc-400">
            {language === "uz" ? "Bronlar yo‘q" : "Брони не найдены"}
          </div>
        ) : (
          <div className="space-y-3">
            {reservations.map((reservation) => (
              <article
                key={reservation.id}
                className="rounded-[24px] border border-white/8 bg-[#121216] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold">
                      #{reservation.id.slice(0, 8)}
                    </h2>

                    <div
                      className={[
                        "mt-2 inline-flex rounded-full border px-3 py-1 text-[11px]",
                        getStatusStyle(reservation.status),
                      ].join(" ")}
                    >
                      {getStatusLabel(reservation.status, language)}
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3 text-sm text-zinc-300">
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-zinc-500" />
                    <span>{reservation.reservation_date}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-zinc-500" />
                    <span>{reservation.reservation_time}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-zinc-500" />
                    <span>{reservation.guests} ta</span>
                  </div>

                  <div className="rounded-2xl bg-white/[0.03] px-3 py-3 text-zinc-400">
                    {reservation.note || (language === "uz" ? "Izoh yo‘q" : "Без комментария")}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}