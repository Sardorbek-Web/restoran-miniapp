"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Clock3, PackageCheck } from "lucide-react";
import { useTelegramUser } from "@/hooks/use-telegram-user";
import { useLanguage } from "@/components/providers/language-provider";
import { getUserOrders } from "@/lib/api/get-user-orders";
import LanguageSwitcher from "@/components/common/language-switcher";

type OrderItem = {
  id: string;
  item_name: string;
  quantity: number;
  price: number;
};

type Order = {
  id: string;
  total: number;
  status: string;
  order_type: string;
  payment_method: string;
  address: string | null;
  created_at: string;
  order_items?: OrderItem[];
};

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

function getStatusLabel(status: string, language: string) {
  const uz: Record<string, string> = {
    pending: "Kutilmoqda",
    accepted: "Qabul qilindi",
    preparing: "Tayyorlanmoqda",
    delivered: "Yetkazildi",
  };

  const ru: Record<string, string> = {
    pending: "Ожидается",
    accepted: "Принят",
    preparing: "Готовится",
    delivered: "Доставлен",
  };

  return language === "uz" ? uz[status] ?? status : ru[status] ?? status;
}

export default function OrdersPage() {
  const { user } = useTelegramUser();
  const { language } = useLanguage();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      if (!user?.id) return;

      try {
        setLoading(true);
        const data = await getUserOrders(user.id);
        setOrders((data as Order[]) ?? []);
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
        <header className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/profile"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 hover:bg-white/[0.06]"
            >
              <ArrowLeft className="h-[18px] w-[18px]" />
            </Link>

            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                Orders
              </p>
              <h1 className="mt-1 text-2xl font-semibold">Buyurtmalarim</h1>
            </div>
          </div>

          <LanguageSwitcher />
        </header>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-[24px] bg-white/[0.04]"
              />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-[#121216] px-5 py-14 text-center">
            <PackageCheck className="mx-auto h-8 w-8 text-zinc-500" />
            <p className="mt-4 text-zinc-400">
              {language === "uz"
                ? "Hali buyurtmalar yo‘q"
                : "Заказов пока нет"}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {orders.map((order) => (
              <article
                key={order.id}
                className="rounded-[24px] border border-white/8 bg-[#121216] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold">
                      #{order.id.slice(0, 8)}
                    </h2>
                    <p className="mt-2 text-sm text-zinc-400">
                      {getStatusLabel(order.status, language)}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-white/[0.04] px-3 py-2 text-sm font-semibold text-white">
                    {formatPrice(order.total)}
                  </div>
                </div>

                <div className="mt-4 space-y-2 text-sm text-zinc-400">
                  <div className="flex items-center gap-2">
                    <Clock3 className="h-4 w-4" />
                    {formatDate(order.created_at)}
                  </div>

                  <p>
                    {language === "uz" ? "To‘lov" : "Оплата"}:{" "}
                    <span className="text-white">
                      {order.payment_method === "cash"
                        ? language === "uz"
                          ? "Naqd"
                          : "Наличные"
                        : order.payment_method}
                    </span>
                  </p>

                  <p>
                    {language === "uz" ? "Turi" : "Тип"}:{" "}
                    <span className="text-white">{order.order_type}</span>
                  </p>

                  <p>
                    {language === "uz" ? "Manzil" : "Адрес"}:{" "}
                    <span className="text-white">{order.address ?? "-"}</span>
                  </p>
                </div>

                <div className="mt-4 rounded-2xl border border-white/8 bg-white/[0.03] p-3">
                  <p className="mb-2 text-sm font-medium text-white">
                    {language === "uz" ? "Mahsulotlar" : "Товары"}
                  </p>

                  <div className="space-y-2">
                    {order.order_items?.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between rounded-xl bg-black/20 px-3 py-2 text-sm"
                      >
                        <div>
                          <p className="text-white">{item.item_name}</p>
                          <p className="text-xs text-zinc-500">
                            {item.quantity} ta
                          </p>
                        </div>

                        <div className="text-zinc-300">
                          {formatPrice(item.price * item.quantity)}
                        </div>
                      </div>
                    ))}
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