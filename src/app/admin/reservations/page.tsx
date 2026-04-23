"use client";

import { useEffect, useMemo, useState } from "react";
import { CalendarDays, ChevronDown, RefreshCcw, Users } from "lucide-react";
import { getReservations } from "@/lib/api/get-reservations";
import { updateReservationStatus } from "@/lib/api/update-reservation-status";

type ReservationStatus = "pending" | "confirmed" | "cancelled";

type Reservation = {
  id: string;
  user_id: number | null;
  reservation_date: string;
  reservation_time: string;
  guests: number;
  status: ReservationStatus;
  note: string | null;
  created_at: string;
};

const statusOptions: ReservationStatus[] = [
  "pending",
  "confirmed",
  "cancelled",
];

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

function getStatusStyle(status: ReservationStatus) {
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

export default function AdminReservationsPage() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | ReservationStatus>("all");

  const loadReservations = async () => {
    try {
      setLoading(true);
      const data = await getReservations();
      setReservations(data as Reservation[]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReservations();
  }, []);

  const handleStatusChange = async (
    reservationId: string,
    status: ReservationStatus,
  ) => {
    try {
      setUpdatingId(reservationId);
      await updateReservationStatus(reservationId, status);

      setReservations((prev) =>
        prev.map((reservation) =>
          reservation.id === reservationId
            ? { ...reservation, status }
            : reservation,
        ),
      );
    } catch (error) {
      console.error(error);
      alert("Status yangilanmadi");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredReservations = useMemo(() => {
    if (filter === "all") return reservations;
    return reservations.filter((item) => item.status === filter);
  }, [reservations, filter]);

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto w-full max-w-md px-4 pb-24 pt-4">
        <header className="sticky top-0 z-20 -mx-4 mb-4 border-b border-white/5 bg-[#09090B]/90 px-4 pb-4 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                Admin panel
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                Bronlar
              </h1>
            </div>

            <button
              onClick={loadReservations}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]"
            >
              <RefreshCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            <FilterChip
              active={filter === "all"}
              onClick={() => setFilter("all")}
              label="Barchasi"
            />
            <FilterChip
              active={filter === "pending"}
              onClick={() => setFilter("pending")}
              label="Kutilmoqda"
            />
            <FilterChip
              active={filter === "confirmed"}
              onClick={() => setFilter("confirmed")}
              label="Tasdiqlandi"
            />
            <FilterChip
              active={filter === "cancelled"}
              onClick={() => setFilter("cancelled")}
              label="Bekor qilindi"
            />
          </div>
        </header>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-44 animate-pulse rounded-[24px] bg-white/[0.04]"
              />
            ))}
          </div>
        ) : filteredReservations.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-[#121216] px-5 py-14 text-center text-zinc-400">
            Bron topilmadi
          </div>
        ) : (
          <div className="space-y-3">
            {filteredReservations.map((reservation) => {
              const isUpdating = updatingId === reservation.id;

              return (
                <article
                  key={reservation.id}
                  className="rounded-[24px] border border-white/8 bg-[#121216] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold">
                          #{reservation.id.slice(0, 8)}
                        </h2>

                        <span
                          className={[
                            "rounded-full border px-3 py-1 text-[11px]",
                            getStatusStyle(reservation.status),
                          ].join(" ")}
                        >
                          {getStatusLabel(reservation.status)}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-zinc-400">
                        User ID: {reservation.user_id ?? "-"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-zinc-300">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-zinc-500" />
                      {reservation.reservation_date} / {reservation.reservation_time}
                    </div>

                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-zinc-500" />
                      {reservation.guests} ta odam
                    </div>

                    <p className="rounded-xl bg-white/[0.03] px-3 py-2 text-zinc-400">
                      {reservation.note || "Izoh yo‘q"}
                    </p>
                  </div>

                  <div className="mt-4">
                    <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-zinc-500">
                      Status
                    </label>

                    <div className="relative">
                      <select
                        value={reservation.status}
                        disabled={isUpdating}
                        onChange={(e) =>
                          handleStatusChange(
                            reservation.id,
                            e.target.value as ReservationStatus,
                          )
                        }
                        className="w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 pr-10 text-sm text-white outline-none"
                      >
                        {statusOptions.map((status) => (
                          <option
                            key={status}
                            value={status}
                            className="bg-[#121216]"
                          >
                            {getStatusLabel(status)}
                          </option>
                        ))}
                      </select>

                      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={[
        "whitespace-nowrap rounded-2xl border px-4 py-2.5 text-sm transition",
        active
          ? "border-violet-400/30 bg-violet-500/20 text-violet-200"
          : "border-white/8 bg-[#121216] text-zinc-300",
      ].join(" ")}
    >
      {label}
    </button>
  );
}