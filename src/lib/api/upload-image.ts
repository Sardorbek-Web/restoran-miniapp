import { supabase } from "@/lib/supabase/client";

export async function uploadImage(file: File) {
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random()
    .toString(36)
    .slice(2)}.${fileExt}`;
  const filePath = `menu/${fileName}`;

  const { error } = await supabase.storage
    .from("menu-images")
    .upload(filePath, file, {
      cacheControl: "3600",
      upsert: false,
    });

  if (error) {
    console.error("UPLOAD ERROR:", error);
    throw error;
  }

  const { data } = supabase.storage.from("menu-images").getPublicUrl(filePath);

  return data.publicUrl;
}