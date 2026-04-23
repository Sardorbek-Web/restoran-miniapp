"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import LanguageSwitcher from "@/components/common/language-switcher";
import { useTelegramUser } from "@/hooks/use-telegram-user";
import { createOrder } from "@/lib/api/create-order";
import { useCartStore } from "@/store/cart-store";

function formatPrice(value: number) {
  return `${value.toLocaleString("ru-RU")} so‘m`;
}

export default function CartPage() {
  const { language } = useLanguage();
  const { user } = useTelegramUser();

  const { items, increaseItem, decreaseItem, removeItem, clearCart } =
    useCartStore();

  const [loading, setLoading] = useState(false);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items],
  );

  const handleCheckout = async () => {
    if (!user?.id) {
      alert("User topilmadi");
      return;
    }

    if (items.length === 0) {
      alert(language === "uz" ? "Savatcha bo‘sh" : "Корзина пуста");
      return;
    }

    try {
      setLoading(true);

      await createOrder({
        userId: user.id,
        total,
        orderType: "delivery",
        paymentMethod: "cash",
        address: "Telegram orqali yuborildi",
        items: items.map((item) => ({
          menuId: item.id,
          itemName: item.name,
          quantity: item.quantity,
          price: item.price,
        })),
      });

      alert(
        language === "uz"
          ? "Buyurtma yuborildi ✅"
          : "Заказ отправлен ✅",
      );

      clearCart();
    } catch (error: any) {
      console.error(error);
      alert(error?.message || "Xatolik yuz berdi");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto max-w-md px-4 pb-24 pt-4">
        <header className="mb-5 flex items-center justify-between">
          <Link
            href="/menu"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <ArrowLeft />
          </Link>

          <h1 className="text-lg font-semibold">
            {language === "uz" ? "Savatcha" : "Корзина"}
          </h1>

          <LanguageSwitcher />
        </header>

        {items.length === 0 ? (
          <div className="mt-20 text-center text-zinc-400">
            <ShoppingBag className="mx-auto mb-3" />
            {language === "uz" ? "Savatcha bo‘sh" : "Корзина пуста"}
          </div>
        ) : (
          <>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl bg-[#121216] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-medium">{item.name}</h3>
                      <p className="mt-1 text-sm text-zinc-400">
                        {formatPrice(item.price)}
                      </p>
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="rounded-lg bg-red-500/20 p-2"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => decreaseItem(item.id)}
                        className="rounded-lg bg-white/10 p-2"
                      >
                        <Minus size={14} />
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        onClick={() => increaseItem(item.id)}
                        className="rounded-lg bg-white/10 p-2"
                      >
                        <Plus size={14} />
                      </button>
                    </div>

                    <div className="text-sm text-white">
                      {formatPrice(item.price * item.quantity)}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-xl bg-[#121216] p-4">
              <div className="mb-2 flex justify-between text-zinc-400">
                <span>{language === "uz" ? "Jami" : "Итого"}</span>
                <span>{formatPrice(total)}</span>
              </div>

              <div className="flex justify-between text-zinc-400">
                <span>
                  {language === "uz" ? "To‘lov turi" : "Тип оплаты"}
                </span>
                <span className="text-white">
                  {language === "uz" ? "Naqd" : "Наличные"}
                </span>
              </div>

              <button
                onClick={handleCheckout}
                disabled={loading}
                className="mt-4 w-full rounded-xl bg-violet-500 py-3 font-medium disabled:opacity-60"
              >
                {loading
                  ? "..."
                  : language === "uz"
                  ? "Buyurtma berish"
                  : "Оформить заказ"}
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}