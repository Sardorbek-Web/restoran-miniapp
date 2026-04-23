"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Clock3,
  Heart,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import LanguageSwitcher from "@/components/common/language-switcher";
import { useLanguage } from "@/components/providers/language-provider";
import { getMenu } from "@/lib/api/get-menu";
import { useCartStore } from "@/store/cart-store";

const categoriesRaw = [
  { uz: "Barchasi", ru: "Все" },
  { uz: "Burger", ru: "Бургеры" },
  { uz: "Pizza", ru: "Пицца" },
  { uz: "Drinks", ru: "Напитки" },
  { uz: "Dessert", ru: "Десерты" },
  { uz: "Steak", ru: "Стейки" },
  { uz: "Salad", ru: "Салаты" },
];

type MenuItem = {
  id: string | number;
  name: string;
  category: string;
  descriptionUz?: string;
  descriptionRu?: string;
  description?: string;
  price: number;
  rating?: number;
  prepTime?: string;
  badgeUz?: string;
  badgeRu?: string;
  image: string;
};

const fallbackMenuItems: MenuItem[] = [
  {
    id: 1,
    name: "Truffle Burger",
    category: "Burger",
    descriptionUz: "Mol go‘shti, cheddar, truffle sous, karamellashgan piyoz.",
    descriptionRu: "Говядина, чеддер, трюфельный соус, карамелизированный лук.",
    price: 58000,
    rating: 4.9,
    prepTime: "15 min",
    badgeUz: "Top dish",
    badgeRu: "Топ блюдо",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 2,
    name: "Creamy Pasta",
    category: "Pizza",
    descriptionUz: "Parmesan, qaymoqli sous va yumshoq tovuq filesi.",
    descriptionRu: "Пармезан, сливочный соус и нежное куриное филе.",
    price: 49000,
    rating: 4.7,
    prepTime: "12 min",
    badgeUz: "Chef choice",
    badgeRu: "Выбор шефа",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop",
  },
  {
    id: 3,
    name: "Smoked Steak",
    category: "Steak",
    descriptionUz: "Medium grilled steak, pepper sauce va grilled vegetables.",
    descriptionRu: "Стейк medium, перечный соус и овощи гриль.",
    price: 96000,
    rating: 5,
    prepTime: "20 min",
    badgeUz: "Premium",
    badgeRu: "Премиум",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
  },
];

function formatPrice(value: number) {
  return `${value.toLocaleString("ru-RU")} so‘m`;
}

export default function MenuPage() {
  const { t, language } = useLanguage();
  const defaultCategory = language === "uz" ? "Barchasi" : "Все";

  const [activeCategory, setActiveCategory] = useState(defaultCategory);
  const [query, setQuery] = useState("");
  const [menuData, setMenuData] = useState<MenuItem[]>([]);

  const { items: cartItems, addItem, increaseItem, decreaseItem } =
    useCartStore();

  useEffect(() => {
    getMenu()
      .then((data) => {
        if (!Array.isArray(data)) return;

        const normalized: MenuItem[] = data.map((item: any) => ({
          id: item.id,
          name: item.name,
          category: item.category,
          descriptionUz: item.description,
          descriptionRu: item.description,
          price: item.price,
          rating: item.rating ?? 4.8,
          prepTime: item.prep_time ?? "15 min",
          badgeUz: item.badge ?? "Top dish",
          badgeRu: item.badge ?? "Топ блюдо",
          image:
            item.image ||
            "https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop",
        }));

        setMenuData(normalized);
      })
      .catch((error) => {
        console.error("MENU FETCH ERROR:", error);
      });
  }, []);

  useEffect(() => {
    setActiveCategory(language === "uz" ? "Barchasi" : "Все");
  }, [language]);

  const items = menuData.length ? menuData : fallbackMenuItems;

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const currentAll = language === "uz" ? "Barchasi" : "Все";

      const currentCategory =
        language === "uz"
          ? item.category
          : categoriesRaw.find((c) => c.uz === item.category)?.ru ?? item.category;

      const byCategory =
        activeCategory === currentAll || currentCategory === activeCategory;

      const searchableText = `${item.name} ${item.descriptionUz ?? ""} ${
        item.descriptionRu ?? ""
      } ${item.description ?? ""}`.toLowerCase();

      const byQuery = searchableText.includes(query.toLowerCase());

      return byCategory && byQuery;
    });
  }, [activeCategory, query, language, items]);

  const totalCartItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const categories = categoriesRaw.map((item) =>
    language === "uz" ? item.uz : item.ru,
  );

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto w-full max-w-md px-4 pb-28 pt-4">
        <header className="mb-5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:bg-white/[0.06]"
            >
              <ArrowLeft className="h-[18px] w-[18px]" />
            </Link>

            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">
                {t.menuPage.subtitle}
              </p>
              <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                {t.menuPage.title}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher />
            <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:bg-white/[0.06]">
              <SlidersHorizontal className="h-[18px] w-[18px]" />
            </button>
          </div>
        </header>

        <section className="rounded-[26px] border border-white/8 bg-[#121216] p-3 shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
          <div className="flex items-center gap-3 rounded-2xl border border-white/8 bg-[#0E0E12] px-4 py-3">
            <Search className="h-4 w-4 text-zinc-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.menuPage.searchPlaceholder}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-zinc-500"
            />
          </div>

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => {
              const active = activeCategory === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={[
                    "whitespace-nowrap rounded-2xl border px-4 py-3 text-sm transition",
                    active
                      ? "border-violet-400/30 bg-violet-500/20 text-violet-200"
                      : "border-white/8 bg-[#0E0E12] text-zinc-300 hover:bg-[#18181f]",
                  ].join(" ")}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </section>

        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-lg font-semibold tracking-tight">
              {t.menuPage.title}
            </h2>
            <span className="text-sm text-zinc-400">
              {filteredItems.length} {t.menuPage.itemCount}
            </span>
          </div>

          <div className="space-y-3">
            {filteredItems.map((item) => {
              const itemId = String(item.id);
              const cartItem = cartItems.find((cart) => cart.id === itemId);
              const count = cartItem?.quantity ?? 0;

              return (
                <article
                  key={itemId}
                  className="overflow-hidden rounded-[26px] border border-white/8 bg-[#121216] shadow-[0_12px_30px_rgba(0,0,0,0.28)]"
                >
                  <div className="relative h-44 w-full">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 420px"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />

                    <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] text-white backdrop-blur">
                      {language === "uz"
                        ? item.badgeUz ?? "Top dish"
                        : item.badgeRu ?? "Топ блюдо"}
                    </div>

                    <button className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white backdrop-blur transition hover:bg-black/50">
                      <Heart className="h-4 w-4" />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white backdrop-blur">
                        <Star className="h-3.5 w-3.5 fill-white text-white" />
                        {item.rating ?? 4.8}
                      </div>

                      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white backdrop-blur">
                        <Clock3 className="h-3.5 w-3.5" />
                        {item.prepTime ?? "15 min"}
                      </div>
                    </div>
                  </div>

                  <div className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold tracking-tight">
                          {item.name}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-zinc-400">
                          {language === "uz"
                            ? item.descriptionUz ?? item.description ?? ""
                            : item.descriptionRu ?? item.description ?? ""}
                        </p>
                      </div>

                      <div className="rounded-2xl bg-white/[0.04] px-3 py-2 text-sm font-medium text-white">
                        {formatPrice(item.price)}
                      </div>
                    </div>

                    <div className="mt-4 flex items-center gap-3">
                      {count === 0 ? (
                        <button
                          onClick={() =>
                            addItem({
                              id: itemId,
                              name: item.name,
                              price: item.price,
                              image: item.image,
                              descriptionUz: item.descriptionUz ?? item.description,
                              descriptionRu: item.descriptionRu ?? item.description,
                            })
                          }
                          className="inline-flex flex-1 items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black transition hover:opacity-90"
                        >
                          {t.common.addToCart}
                        </button>
                      ) : (
                        <div className="flex flex-1 items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2">
                          <button
                            onClick={() => decreaseItem(itemId)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] text-zinc-200 transition hover:bg-white/[0.08]"
                          >
                            <Minus className="h-4 w-4" />
                          </button>

                          <span className="text-sm font-medium text-white">
                            {count} ta
                          </span>

                          <button
                            onClick={() => increaseItem(itemId)}
                            className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500 text-white transition hover:opacity-90"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      )}

                      <Link
                        href="/cart"
                        className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-200 transition hover:bg-white/[0.07]"
                      >
                        <ShoppingBag className="h-5 w-5" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-24px)] max-w-md -translate-x-1/2">
        <div className="flex items-center justify-between rounded-[28px] border border-white/10 bg-black/70 p-3 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
          <div>
            <p className="text-xs text-zinc-400">{t.common.cart}</p>
            <p className="text-sm font-medium text-white">
              {totalCartItems} {t.common.items}
            </p>
          </div>

          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 text-sm font-medium text-white shadow-[0_10px_24px_rgba(139,92,246,0.35)] transition hover:opacity-90"
          >
            <ShoppingBag className="h-4 w-4" />
            {t.common.cart}
          </Link>
        </div>
      </div>
    </main>
  );
}