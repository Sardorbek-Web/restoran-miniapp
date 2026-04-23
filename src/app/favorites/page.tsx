"use client";

import Link from "next/link";
import { ArrowLeft, Heart, ShoppingBag } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";
import LanguageSwitcher from "@/components/common/language-switcher";

export default function FavoritesPage() {
  const { t, language } = useLanguage();

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto w-full max-w-md px-4 pt-4">
        <header className="mb-5 flex items-center justify-between">
          <Link
            href="/"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]"
          >
            <ArrowLeft />
          </Link>

          <h1 className="text-lg font-semibold">{t.common.favorites}</h1>

          <LanguageSwitcher />
        </header>

        <div className="text-center mt-20">
          <Heart className="mx-auto h-10 w-10 text-zinc-500" />
          <p className="mt-4 text-zinc-400">
            {language === "uz"
              ? "Hali sevimlilar yo‘q"
              : "Пока нет избранного"}
          </p>

          <Link
            href="/menu"
            className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-3 text-black"
          >
            <ShoppingBag />
            {t.common.menu}
          </Link>
        </div>
      </div>
    </main>
  );
}