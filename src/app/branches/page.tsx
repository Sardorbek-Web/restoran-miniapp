"use client";

import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import LanguageSwitcher from "@/components/common/language-switcher";

const branches = [
  { name: "Chilonzor", address: "Kvartal 12" },
  { name: "Yunusobod", address: "Amir Temur" },
];

export default function BranchesPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white">
      <div className="mx-auto max-w-md px-4 pt-4">
        <header className="flex justify-between mb-5">
          <Link href="/" className="p-2 border rounded-xl">
            <ArrowLeft />
          </Link>

          <h1>Branches</h1>

          <LanguageSwitcher />
        </header>

        <div className="space-y-3">
          {branches.map((b) => (
            <div
              key={b.name}
              className="p-4 bg-[#121216] rounded-2xl border border-white/10"
            >
              <div className="flex gap-2">
                <MapPin />
                {b.name}
              </div>
              <p className="text-sm text-zinc-400">{b.address}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}