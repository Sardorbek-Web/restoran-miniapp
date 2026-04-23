"use client";

import { Languages } from "lucide-react";
import { useLanguage } from "@/components/providers/language-provider";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl text-zinc-300">
        <Languages className="h-4 w-4" />
      </div>

      <button
        onClick={() => setLanguage("uz")}
        className={[
          "rounded-xl px-3 py-2 text-xs font-medium transition",
          language === "uz"
            ? "bg-violet-500 text-white"
            : "text-zinc-400 hover:text-zinc-200",
        ].join(" ")}
      >
        O‘z
      </button>

      <button
        onClick={() => setLanguage("ru")}
        className={[
          "rounded-xl px-3 py-2 text-xs font-medium transition",
          language === "ru"
            ? "bg-violet-500 text-white"
            : "text-zinc-400 hover:text-zinc-200",
        ].join(" ")}
      >
        Ру
      </button>
    </div>
  );
}