"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Clock3,
  Heart,
  LayoutDashboard,
  MapPin,
  Search,
  ShoppingBag,
  Sparkles,
  Star,
  UtensilsCrossed,
  UserRound,
} from "lucide-react";
import LanguageSwitcher from "@/components/common/language-switcher";
import { useLanguage } from "@/components/providers/language-provider";
import { useTelegramUser } from "@/hooks/use-telegram-user";
import { useUserRole } from "@/hooks/use-user-role";

const categories = [
  { id: 1, nameUz: "Burger", nameRu: "Бургеры" },
  { id: 2, nameUz: "Pizza", nameRu: "Пицца" },
  { id: 3, nameUz: "Drinks", nameRu: "Напитки" },
  { id: 4, nameUz: "Dessert", nameRu: "Десерты" },
  { id: 5, nameUz: "Steak", nameRu: "Стейки" },
  { id: 6, nameUz: "Salad", nameRu: "Салаты" },
];

const featuredDishes = [
  {
    id: 1,
    name: "Truffle Burger",
    descriptionUz: "Mol go‘shti, cheddar, truffle sous, karamellashgan piyoz",
    descriptionRu:
      "Говядина, чеддер, трюфельный соус, карамелизированный лук",
    price: "58 000 so‘m",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1200&auto=format&fit=crop",
    badgeKey: "topDish" as const,
    rating: "4.9",
    time: "15 min",
  },
  {
    id: 2,
    name: "Creamy Pasta",
    descriptionUz: "Parmesan, qaymoqli sous, yumshoq tovuq filesi",
    descriptionRu: "Пармезан, сливочный соус, нежное куриное филе",
    price: "49 000 so‘m",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=1200&auto=format&fit=crop",
    badgeKey: "chefChoice" as const,
    rating: "4.8",
    time: "12 min",
  },
  {
    id: 3,
    name: "Smoked Steak",
    descriptionUz: "Medium grilled steak, pepper sauce, grilled vegetables",
    descriptionRu: "Стейк medium, перечный соус, овощи гриль",
    price: "96 000 so‘m",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop",
    badgeKey: "premium" as const,
    rating: "5.0",
    time: "20 min",
  },
  {
    id: 4,
    name: "Berry Dessert",
    descriptionUz: "Yengil krem, berry mix, premium topping",
    descriptionRu: "Нежный крем, ягодный микс, премиум топпинг",
    price: "34 000 so‘m",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=1200&auto=format&fit=crop",
    badgeKey: "sweetPick" as const,
    rating: "4.7",
    time: "8 min",
  },
];

export default function HomePage() {
  const { t, language } = useLanguage();
  const { user } = useTelegramUser();
  const { role } = useUserRole(user?.id);

  const quickActions = [
    {
      id: 1,
      title: t.home.quickMenu,
      subtitle: t.home.quickMenuSub,
      href: "/menu",
      icon: UtensilsCrossed,
    },
    {
      id: 2,
      title: t.home.quickReserve,
      subtitle: t.home.quickReserveSub,
      href: "/reservation",
      icon: CalendarDays,
    },
    {
      id: 3,
      title: t.home.quickOrder,
      subtitle: t.home.quickOrderSub,
      href: "/cart",
      icon: ShoppingBag,
    },
    role === "admin"
      ? {
          id: 4,
          title: "Admin",
          subtitle: "Boshqaruv paneli",
          href: "/admin",
          icon: LayoutDashboard,
        }
      : {
          id: 4,
          title: t.home.quickProfile,
          subtitle: t.home.quickProfileSub,
          href: "/profile",
          icon: UserRound,
        },
  ];

  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-28 pt-4">
        <header className="mb-5 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-zinc-500">
              {t.home.premiumRestaurant}
            </p>

            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-white">
              Bozorcha
            </h1>

            <p className="mt-1 text-xs text-zinc-400">
              {language === "uz"
                ? `Salom, ${user?.first_name ?? "mehmon"}`
                : `Здравствуйте, ${user?.first_name ?? "гость"}`}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:bg-white/[0.06]">
              <Search className="h-[18px] w-[18px]" />
            </button>

            <div className="hidden sm:block">
              <LanguageSwitcher />
            </div>
          </div>
        </header>

        <div className="mb-4 sm:hidden">
          <LanguageSwitcher />
        </div>

        <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(168,85,247,0.5),_rgba(236,72,153,0.3),_rgba(24,24,27,0.95)_70%)] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)]">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute bottom-0 left-0 h-32 w-32 rounded-full bg-fuchsia-500/10 blur-3xl" />

          <div className="relative z-10">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs text-white/80 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              {t.home.heroBadge}
            </div>

            <h2 className="max-w-[260px] text-3xl font-semibold leading-tight tracking-tight text-white">
              {t.home.heroTitle}
            </h2>

            <p className="mt-3 max-w-[280px] text-sm leading-6 text-white/75">
              {t.home.heroDescription}
            </p>

            <div className="mt-5 flex gap-3">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black transition hover:opacity-90"
              >
                {t.home.openMenu}
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/reservation"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white backdrop-blur transition hover:bg-white/15"
              >
                {t.home.reserveTable}
              </Link>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <HeroStat title="4.9" subtitle={t.home.rating} />
              <HeroStat title="15m" subtitle={t.home.prepTime} />
              <HeroStat title="24/7" subtitle={t.home.available247} />
            </div>
          </div>
        </section>

        <section className="mt-6">
          <SectionHeader
            title={t.common.quickActions}
            actionLabel={t.common.viewAll}
            href={role === "admin" ? "/admin" : "/menu"}
          />

          <div className="mt-3 grid grid-cols-2 gap-3">
            {quickActions.map((item) => {
              const Icon = item.icon;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className="group rounded-[24px] border border-white/8 bg-[#121216] p-4 shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition hover:border-white/15 hover:bg-[#15151B]"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.04] text-zinc-200">
                    <Icon className="h-5 w-5" />
                  </div>

                  <div className="mt-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-medium text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-5 text-zinc-400">
                        {item.subtitle}
                      </p>
                    </div>

                    <ChevronRight className="mt-0.5 h-4 w-4 text-zinc-500 transition group-hover:text-zinc-300" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="mt-6">
          <SectionHeader
            title={t.common.categories}
            actionLabel={t.common.viewAll}
            href="/menu"
          />

          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {categories.map((category, index) => (
              <button
                key={category.id}
                className={[
                  "whitespace-nowrap rounded-2xl border px-4 py-3 text-sm transition",
                  index === 0
                    ? "border-violet-400/30 bg-violet-500/20 text-violet-200"
                    : "border-white/8 bg-[#121216] text-zinc-300 hover:bg-[#16161D]",
                ].join(" ")}
              >
                {language === "uz" ? category.nameUz : category.nameRu}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-6">
          <SectionHeader
            title={t.common.recommended}
            actionLabel={t.common.menu}
            href="/menu"
          />

          <div className="mt-3 space-y-3">
            {featuredDishes.map((dish) => (
              <article
                key={dish.id}
                className="overflow-hidden rounded-[26px] border border-white/8 bg-[#121216] shadow-[0_12px_30px_rgba(0,0,0,0.28)]"
              >
                <div className="relative h-44 w-full">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 420px"
                    priority={dish.id === 1}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  <div className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-[11px] text-white backdrop-blur">
                    {t.home[dish.badgeKey]}
                  </div>

                  <button className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/35 text-white backdrop-blur transition hover:bg-black/50">
                    <Heart className="h-4 w-4" />
                  </button>

                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white backdrop-blur">
                      <Star className="h-3.5 w-3.5 fill-white text-white" />
                      {dish.rating}
                    </div>

                    <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-3 py-1 text-xs text-white backdrop-blur">
                      <Clock3 className="h-3.5 w-3.5" />
                      {dish.time}
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold tracking-tight text-white">
                        {dish.name}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-zinc-400">
                        {language === "uz"
                          ? dish.descriptionUz
                          : dish.descriptionRu}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white/[0.04] px-3 py-2 text-sm font-medium text-white">
                      {dish.price}
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-3">
                    <Link
                      href="/menu"
                      className="inline-flex flex-1 items-center justify-center rounded-2xl bg-white px-4 py-3 text-sm font-medium text-black transition hover:opacity-90"
                    >
                      {t.common.addToCart}
                    </Link>

                    <Link
                      href="/menu"
                      className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-200 transition hover:bg-white/[0.07]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-[28px] border border-white/8 bg-[#121216] p-5 shadow-[0_12px_30px_rgba(0,0,0,0.28)]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-1 text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                <MapPin className="h-3.5 w-3.5" />
                {t.home.branchLabel}
              </div>

              <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                {t.home.todayOffer}
              </h3>

              <p className="mt-2 max-w-[260px] text-sm leading-6 text-zinc-400">
                {t.home.offerDescription}
              </p>
            </div>

            <div className="rounded-2xl border border-violet-400/20 bg-violet-500/10 px-3 py-2 text-sm text-violet-200">
              -20%
            </div>
          </div>

          <div className="mt-4">
            <Link
              href="/menu"
              className="inline-flex items-center gap-2 text-sm font-medium text-white"
            >
              {t.home.viewOffer}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>

      <BottomNav />
    </main>
  );
}

function HeroStat({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-black/20 px-3 py-3 backdrop-blur">
      <div className="text-lg font-semibold text-white">{title}</div>
      <div className="mt-1 text-xs text-white/60">{subtitle}</div>
    </div>
  );
}

function SectionHeader({
  title,
  actionLabel,
  href,
}: {
  title: string;
  actionLabel: string;
  href: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-lg font-semibold tracking-tight text-white">
        {title}
      </h2>

      <Link
        href={href}
        className="text-sm font-medium text-zinc-400 transition hover:text-zinc-200"
      >
        {actionLabel}
      </Link>
    </div>
  );
}

function BottomNav() {
  const { t, language } = useLanguage();

  const items = [
    {
      label: language === "uz" ? "Home" : "Главная",
      icon: HomeIcon,
      href: "/",
    },
    { label: t.common.menu, icon: UtensilsCrossed, href: "/menu" },
    { label: t.common.cart, icon: ShoppingBag, href: "/cart" },
    { label: t.common.favorites, icon: Heart, href: "/favorites" },
    { label: t.common.profile, icon: UserRound, href: "/profile" },
  ];

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[calc(100%-24px)] max-w-md -translate-x-1/2">
      <nav className="grid grid-cols-5 rounded-[28px] border border-white/10 bg-black/70 p-2 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl">
        {items.map((item, index) => {
          const Icon = item.icon;
          const active = index === 0;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={[
                "flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-3 text-[11px] transition",
                active
                  ? "bg-violet-500 text-white shadow-[0_10px_24px_rgba(139,92,246,0.35)]"
                  : "text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-200",
              ].join(" ")}
            >
              <Icon className="h-[18px] w-[18px]" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

function HomeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.5" />
    </svg>
  );
}