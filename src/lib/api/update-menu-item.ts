import { supabase } from "@/lib/supabase/client";

type UpdateMenuItemInput = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  is_available: boolean;
};

export async function updateMenuItem(input: UpdateMenuItemInput) {
  const { data, error } = await supabase
    .from("menu")
    .update({
      name: input.name,
      description: input.description,
      price: input.price,
      category: input.category,
      image: input.image,
      is_available: input.is_available,
    })
    .eq("id", input.id)
    .select()
    .single();

  if (error) {
    console.error("UPDATE MENU ITEM ERROR:", error);
    throw error;
  }

  return data;
}