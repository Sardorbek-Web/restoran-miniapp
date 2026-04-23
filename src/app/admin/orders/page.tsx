"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCheck,
  ChevronDown,
  Clock3,
  PackageCheck,
  RefreshCcw,
  ShoppingBag,
  Truck,
  UtensilsCrossed,
} from "lucide-react";
import { getOrders } from "@/lib/api/get-orders";
import { updateOrderStatus } from "@/lib/api/update-order-status";

type OrderStatus = "pending" | "accepted" | "preparing" | "delivered";

type OrderItem = {
  id: string;
  item_name: string;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  user_id: number | null;
  total: number;
  status: OrderStatus;
  order_type: string;
  address: string | null;
  created_at: string;
  order_items?: OrderItem[];
};

const statusOptions: OrderStatus[] = [
  "pending",
  "accepted",
  "preparing",
  "delivered",
];

function formatPrice(value: number) {
  return `${value.toLocaleString("ru-RU")} so‘m`;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString("uz-UZ", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatusLabel(status: OrderStatus) {
  switch (status) {
    case "pending":
      return "Kutilmoqda";
    case "accepted":
      return "Qabul qilindi";
    case "preparing":
      return "Tayyorlanmoqda";
    case "delivered":
      return "Yetkazildi";
    default:
      return status;
  }
}

function getStatusStyle(status: OrderStatus) {
  switch (status) {
    case "pending":
      return "border-amber-400/20 bg-amber-500/15 text-amber-300";
    case "accepted":
      return "border-sky-400/20 bg-sky-500/15 text-sky-300";
    case "preparing":
      return "border-violet-400/20 bg-violet-500/15 text-violet-300";
    case "delivered":
      return "border-emerald-400/20 bg-emerald-500/15 text-emerald-300";
    default:
      return "border-zinc-400/20 bg-zinc-500/15 text-zinc-300";
  }
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | OrderStatus>("all");

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await getOrders();
      setOrders(data as Order[]);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId: string, status: OrderStatus) => {
    try {
      setUpdatingId(orderId);
      await updateOrderStatus(orderId, status);

      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status } : order,
        ),
      );
    } catch (error) {
      console.error(error);
      alert("Status o‘zgarmadi");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = useMemo(() => {
    if (filter === "all") return orders;
    return orders.filter((order) => order.status === filter);
  }, [orders, filter]);

  const pendingCount = orders.filter((o) => o.status === "pending").length;
  const preparingCount = orders.filter((o) => o.status === "preparing").length;
  const deliveredCount = orders.filter((o) => o.status === "delivered").length;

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
                Buyurtmalar
              </h1>
            </div>

            <button
              onClick={loadOrders}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-200 transition hover:bg-white/[0.06]"
            >
              <RefreshCcw className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <SmallStat
              label="Kutilmoqda"
              value={pendingCount}
              icon={<Clock3 className="h-4 w-4" />}
            />
            <SmallStat
              label="Oshxona"
              value={preparingCount}
              icon={<UtensilsCrossed className="h-4 w-4" />}
            />
            <SmallStat
              label="Tugagan"
              value={deliveredCount}
              icon={<CheckCheck className="h-4 w-4" />}
            />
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
              active={filter === "accepted"}
              onClick={() => setFilter("accepted")}
              label="Qabul"
            />
            <FilterChip
              active={filter === "preparing"}
              onClick={() => setFilter("preparing")}
              label="Tayyor"
            />
            <FilterChip
              active={filter === "delivered"}
              onClick={() => setFilter("delivered")}
              label="Yetkazildi"
            />
          </div>
        </header>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className="h-52 animate-pulse rounded-[24px] bg-white/[0.04]"
              />
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-[#121216] px-5 py-14 text-center">
            <ShoppingBag className="mx-auto h-8 w-8 text-zinc-500" />
            <p className="mt-4 text-zinc-400">Buyurtma topilmadi</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredOrders.map((order) => {
              const isUpdating = updatingId === order.id;

              return (
                <article
                  key={order.id}
                  className="rounded-[24px] border border-white/8 bg-[#121216] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold text-white">
                          #{order.id.slice(0, 8)}
                        </h2>

                        <span
                          className={[
                            "rounded-full border px-3 py-1 text-[11px]",
                            getStatusStyle(order.status),
                          ].join(" ")}
                        >
                          {getStatusLabel(order.status)}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-zinc-400">
                        {formatDate(order.created_at)}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/[0.04] px-3 py-2 text-sm font-semibold text-white">
                      {formatPrice(order.total)}
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-sm text-zinc-400">
                    <div className="flex items-center justify-between gap-3">
                      <span>Buyurtma turi</span>
                      <span className="rounded-xl bg-white/[0.03] px-2 py-1 text-zinc-200">
                        {order.order_type}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <span>User ID</span>
                      <span className="text-right text-zinc-200">
                        {order.user_id ?? "-"}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <span>Manzil</span>
                      <span className="max-w-[180px] text-right text-zinc-200">
                        {order.address ?? "Kiritilmagan"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.03] p-3">
                    <div className="mb-2 flex items-center gap-2 text-sm font-medium text-white">
                      <PackageCheck className="h-4 w-4" />
                      Mahsulotlar
                    </div>

                    <div className="space-y-2">
                      {order.order_items?.length ? (
                        order.order_items.map((item) => (
                          <div
                            key={item.id}
                            className="flex items-start justify-between gap-3 rounded-xl bg-black/20 px-3 py-2"
                          >
                            <div className="min-w-0">
                              <p className="text-sm text-white">
                                {item.item_name}
                              </p>
                              <p className="text-xs text-zinc-500">
                                {item.quantity} ta
                              </p>
                            </div>

                            <div className="text-right text-sm text-zinc-300">
                              {formatPrice(item.price * item.quantity)}
                            </div>
                          </div>
                        ))
                      ) : (
                        <p className="text-sm text-zinc-500">
                          Mahsulotlar topilmadi
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <label className="mb-2 block text-xs uppercase tracking-[0.16em] text-zinc-500">
                      Statusni almashtirish
                    </label>

                    <div className="relative">
                      <select
                        value={order.status}
                        disabled={isUpdating}
                        onChange={(e) =>
                          handleStatusChange(
                            order.id,
                            e.target.value as OrderStatus,
                          )
                        }
                        className="w-full appearance-none rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 pr-10 text-sm text-white outline-none transition focus:border-violet-400/40 disabled:opacity-60"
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

                  <div className="mt-4 flex items-center justify-between text-xs text-zinc-500">
                    <span>{isUpdating ? "Saqlanmoqda..." : "Tayyor"}</span>
                    <div className="flex items-center gap-1">
                      <Truck className="h-3.5 w-3.5" />
                      <span>{order.order_type}</span>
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

function SmallStat({
  label,
  value,
  icon,
}: {
  label: string;
  value: number;
  icon: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-white/8 bg-[#121216] p-3">
      <div className="flex items-center justify-between text-zinc-400">
        <span className="text-[11px]">{label}</span>
        {icon}
      </div>
      <p className="mt-2 text-lg font-semibold text-white">{value}</p>
    </div>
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