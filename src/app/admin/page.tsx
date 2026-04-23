import Link from "next/link";
import {
  ArrowRight,
  LayoutDashboard,
  MenuSquare,
  Receipt,
  CalendarDays,
  Tags,
  Users,
  MapPinned,
  Settings,
  MessageSquareText,
} from "lucide-react";

const items = [
  { title: "Orders", href: "/admin/orders", icon: Receipt },
  { title: "Reservations", href: "/admin/reservations", icon: CalendarDays },
  { title: "Menu", href: "/admin/menu", icon: MenuSquare },
  { title: "Categories", href: "/admin/categories", icon: Tags },
  { title: "Customers", href: "/admin/customers", icon: Users },
  { title: "Branches", href: "/admin/branches", icon: MapPinned },
  { title: "Reviews", href: "/admin/reviews", icon: MessageSquareText },
  { title: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto w-full max-w-md px-4 py-6">
        <header className="mb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-200">
            <LayoutDashboard className="h-5 w-5" />
          </div>
          <p className="mt-4 text-[11px] uppercase tracking-[0.24em] text-zinc-500">
            Admin panel
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight">
            Dashboard
          </h1>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Restoran boshqaruvi uchun asosiy bo‘limlar.
          </p>
        </header>

        <section className="grid grid-cols-2 gap-3">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                href={item.href}
                className="group rounded-[24px] border border-white/8 bg-[#121216] p-4 shadow-[0_12px_30px_rgba(0,0,0,0.28)] transition hover:border-white/15 hover:bg-[#15151B]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.04] text-zinc-200">
                  <Icon className="h-5 w-5" />
                </div>

                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-medium text-white">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-xs text-zinc-400">
                      Open section
                    </p>
                  </div>

                  <ArrowRight className="mt-0.5 h-4 w-4 text-zinc-500 transition group-hover:text-zinc-300" />
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}