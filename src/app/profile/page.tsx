"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ChevronRight,
  LayoutDashboard,
  ShoppingBag,
  CalendarDays,
  MapPin,
  Settings,
  UserRound,
} from "lucide-react";
import { useTelegramUser } from "@/hooks/use-telegram-user";
import { useUserRole } from "@/hooks/use-user-role";
import { useLanguage } from "@/components/providers/language-provider";
import LanguageSwitcher from "@/components/common/language-switcher";

export default function ProfilePage() {
  const { user } = useTelegramUser();
  const { role } = useUserRole(user?.id);
  const { language } = useLanguage();

  const fullName = [user?.first_name, user?.last_name]
    .filter(Boolean)
    .join(" ");

  const username = user?.username
    ? `@${user.username}`
    : "@telegram_user";

  const isAdmin = role === "admin";

  const customerLinks = [
    {
      title: language === "uz" ? "Buyurtmalarim" : "Мои заказы",
      href: "/orders",
      icon: ShoppingBag,
    },
    {
      title: language === "uz" ? "Bronlarim" : "Мои брони",
      href: "/my-reservations",
      icon: CalendarDays,
    },
    {
      title: language === "uz" ? "Manzillar" : "Адреса",
      href: "/branches",
      icon: MapPin,
    },
  ];

  const adminLinks = [
    {
      title: "Admin panel",
      href: "/admin",
      icon: LayoutDashboard,
    },
    {
      title: "Orders",
      href: "/admin/orders",
      icon: ShoppingBag,
    },
    {
      title: "Reservations",
      href: "/admin/reservations",
      icon: CalendarDays,
    },
    {
      title: "Settings",
      href: "/admin/settings",
      icon: Settings,
    },
  ];

  const links = isAdmin ? adminLinks : customerLinks;

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto max-w-md px-4 pb-16 pt-4">
        {/* HEADER */}
        <header className="mb-5 flex items-center justify-between">
          <Link
            href="/"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <h1 className="text-lg font-semibold">
            {isAdmin
              ? "Admin Profile"
              : language === "uz"
              ? "Profil"
              : "Профиль"}
          </h1>

          <LanguageSwitcher />
        </header>

        {/* USER CARD */}
        <section className="rounded-[28px] border border-white/10 bg-[#121216] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10">
              <UserRound />
            </div>

            <div>
              <h2 className="text-lg font-semibold">
                {fullName || "Telegram User"}
              </h2>
              <p className="text-sm text-zinc-400">{username}</p>

              <div className="mt-2 inline-flex rounded-full bg-violet-500/20 px-3 py-1 text-xs">
                {isAdmin
                  ? "Admin"
                  : language === "uz"
                  ? "Mijoz"
                  : "Клиент"}
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl bg-white/[0.03] p-3 text-sm text-zinc-400">
            ID: <span className="text-white">{user?.id}</span>
          </div>
        </section>

        {/* LINKS */}
        <section className="mt-6 space-y-3">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="flex items-center justify-between rounded-xl bg-[#121216] p-4 border border-white/8"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-white/10">
                    <Icon size={18} />
                  </div>

                  <span>{item.title}</span>
                </div>

                <ChevronRight size={16} />
              </Link>
            );
          })}
        </section>

        {/* LOGOUT (future) */}
        <div className="mt-6 text-center text-zinc-500 text-sm">
          {language === "uz"
            ? "Telegram orqali avtomatik login"
            : "Автоматический вход через Telegram"}
        </div>
      </div>
    </main>
  );
}