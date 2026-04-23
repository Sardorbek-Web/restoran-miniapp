"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import {
  Check,
  ImagePlus,
  Pencil,
  Plus,
  RefreshCcw,
  Trash2,
  X,
} from "lucide-react";
import { getMenu } from "@/lib/api/get-menu";
import { createMenuItem } from "@/lib/api/create-menu-item";
import { updateMenuItem } from "@/lib/api/update-menu-item";
import { deleteMenuItem } from "@/lib/api/delete-menu-item";
import { uploadImage } from "@/lib/api/upload-image";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  is_available?: boolean;
};

type FormState = {
  id?: string;
  name: string;
  description: string;
  price: string;
  category: string;
  image: string;
  is_available: boolean;
};

const emptyForm: FormState = {
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",
  is_available: true,
};

function formatPrice(value: number) {
  return `${value.toLocaleString("ru-RU")} so‘m`;
}

export default function AdminMenuPage() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [editing, setEditing] = useState<FormState>(emptyForm);
  const [isEditMode, setIsEditMode] = useState(false);
  const [query, setQuery] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadMenu = async () => {
    try {
      setLoading(true);
      const data = await getMenu();
      setItems((data as MenuItem[]) ?? []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMenu();
  }, []);

  const filteredItems = useMemo(() => {
    const q = query.toLowerCase();
    return items.filter((item) =>
      `${item.name} ${item.category} ${item.description}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  const resetForm = () => {
    setEditing(emptyForm);
    setIsEditMode(false);
  };

  const handleEdit = (item: MenuItem) => {
    setEditing({
      id: item.id,
      name: item.name,
      description: item.description,
      price: String(item.price),
      category: item.category,
      image: item.image,
      is_available: item.is_available ?? true,
    });
    setIsEditMode(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setUploading(true);
      const url = await uploadImage(file);
      setEditing((prev) => ({ ...prev, image: url }));
    } catch (error) {
      console.error(error);
      alert("Rasm upload bo‘lmadi");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const handleSubmit = async () => {
    if (
      !editing.name.trim() ||
      !editing.description.trim() ||
      !editing.price.trim() ||
      !editing.category.trim() ||
      !editing.image.trim()
    ) {
      alert("Hamma maydonlarni to‘ldiring");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        name: editing.name.trim(),
        description: editing.description.trim(),
        price: Number(editing.price),
        category: editing.category.trim(),
        image: editing.image.trim(),
        is_available: editing.is_available,
      };

      if (Number.isNaN(payload.price)) {
        alert("Narx noto‘g‘ri");
        return;
      }

      if (isEditMode && editing.id) {
        const updated = await updateMenuItem({
          id: editing.id,
          ...payload,
        });

        setItems((prev) =>
          prev.map((item) => (item.id === editing.id ? (updated as MenuItem) : item)),
        );
      } else {
        const created = await createMenuItem(payload);
        setItems((prev) => [created as MenuItem, ...prev]);
      }

      resetForm();
    } catch (error) {
      console.error(error);
      alert("Saqlashda xatolik");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    const ok = window.confirm("Rostdan ham o‘chirasizmi?");
    if (!ok) return;

    try {
      setDeletingId(id);
      await deleteMenuItem(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    } catch (error) {
      console.error(error);
      alert("O‘chirishda xatolik");
    } finally {
      setDeletingId(null);
    }
  };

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
                Menu boshqaruvi
              </h1>
            </div>

            <button
              onClick={loadMenu}
              className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-200 transition hover:bg-white/[0.06]"
            >
              <RefreshCcw className="h-4 w-4" />
            </button>
          </div>
        </header>

        <section className="mb-4 rounded-[24px] border border-white/10 bg-[#121216] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)]">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold">
              {isEditMode ? "Taomni tahrirlash" : "Yangi taom qo‘shish"}
            </h2>

            {isEditMode && (
              <button
                onClick={resetForm}
                className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="space-y-3">
            <input
              value={editing.name}
              onChange={(e) =>
                setEditing((prev) => ({ ...prev, name: e.target.value }))
              }
              placeholder="Taom nomi"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 outline-none"
            />

            <textarea
              value={editing.description}
              onChange={(e) =>
                setEditing((prev) => ({ ...prev, description: e.target.value }))
              }
              placeholder="Tavsif"
              rows={3}
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 outline-none"
            />

            <div className="grid grid-cols-2 gap-3">
              <input
                value={editing.price}
                onChange={(e) =>
                  setEditing((prev) => ({ ...prev, price: e.target.value }))
                }
                placeholder="Narx"
                inputMode="numeric"
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 outline-none"
              />

              <input
                value={editing.category}
                onChange={(e) =>
                  setEditing((prev) => ({ ...prev, category: e.target.value }))
                }
                placeholder="Category"
                className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 outline-none"
              />
            </div>

            <input
              value={editing.image}
              onChange={(e) =>
                setEditing((prev) => ({ ...prev, image: e.target.value }))
              }
              placeholder="Rasm URL"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 outline-none"
            />

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              onClick={handleUploadClick}
              disabled={uploading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200 disabled:opacity-60"
            >
              <ImagePlus className="h-4 w-4" />
              {uploading ? "Rasm yuklanmoqda..." : "Telefonдан rasm tanlash"}
            </button>

            {editing.image && (
              <div className="overflow-hidden rounded-2xl border border-white/10">
                <div className="relative h-44 w-full">
                  <Image
                    src={editing.image}
                    alt="Preview"
                    fill
                    className="object-cover"
                    sizes="420px"
                  />
                </div>
              </div>
            )}

            <button
              onClick={() =>
                setEditing((prev) => ({
                  ...prev,
                  is_available: !prev.is_available,
                }))
              }
              className={[
                "flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-sm",
                editing.is_available
                  ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                  : "border-zinc-400/20 bg-zinc-500/10 text-zinc-300",
              ].join(" ")}
            >
              <span>Availability</span>
              <span>{editing.is_available ? "Available" : "Unavailable"}</span>
            </button>

            <button
              onClick={handleSubmit}
              disabled={saving || uploading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-violet-500 px-4 py-3 text-sm font-medium text-white disabled:opacity-60"
            >
              {isEditMode ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              {saving
                ? "Saqlanmoqda..."
                : isEditMode
                ? "O‘zgarishni saqlash"
                : "Taom qo‘shish"}
            </button>
          </div>
        </section>

        <section className="mb-4">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Taom qidirish..."
            className="w-full rounded-2xl border border-white/10 bg-[#121216] px-4 py-3 outline-none"
          />
        </section>

        {loading ? (
          <div className="space-y-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-36 animate-pulse rounded-[24px] bg-white/[0.04]"
              />
            ))}
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="rounded-[24px] border border-dashed border-white/10 bg-[#121216] px-5 py-14 text-center text-zinc-400">
            Taomlar topilmadi
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map((item) => (
              <article
                key={item.id}
                className="rounded-[24px] border border-white/8 bg-[#121216] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.24)]"
              >
                <div className="flex gap-3">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-white/10">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-semibold">{item.name}</h3>
                      <span
                        className={[
                          "rounded-full border px-2.5 py-1 text-[11px]",
                          item.is_available
                            ? "border-emerald-400/20 bg-emerald-500/10 text-emerald-300"
                            : "border-zinc-400/20 bg-zinc-500/10 text-zinc-300",
                        ].join(" ")}
                      >
                        {item.is_available ? "Available" : "Unavailable"}
                      </span>
                    </div>

                    <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                      {item.description}
                    </p>

                    <div className="mt-2 flex flex-wrap gap-2 text-xs text-zinc-400">
                      <span className="rounded-xl bg-white/[0.03] px-2 py-1">
                        {item.category}
                      </span>
                      <span className="rounded-xl bg-white/[0.03] px-2 py-1">
                        {formatPrice(item.price)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm"
                  >
                    <Pencil className="h-4 w-4" />
                    Tahrirlash
                  </button>

                  <button
                    onClick={() => handleDelete(item.id)}
                    disabled={deletingId === item.id}
                    className="flex items-center justify-center gap-2 rounded-2xl border border-red-400/20 bg-red-500/10 px-4 py-3 text-sm text-red-300 disabled:opacity-60"
                  >
                    <Trash2 className="h-4 w-4" />
                    {deletingId === item.id ? "O‘chirilmoqda..." : "O‘chirish"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}