import { supabase } from "@/lib/supabase/client";

type CreateMenuItemInput = {
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  is_available: boolean;
};

export async function createMenuItem(input: CreateMenuItemInput) {
  const { data, error } = await supabase
    .from("menu")
    .insert({
      name: input.name,
      description: input.description,
      price: input.price,
      category: input.category,
      image: input.image,
      is_available: input.is_available,
    })
    .select()
    .single();

  if (error) {
    console.error("CREATE MENU ITEM ERROR:", error);
    throw error;
  }

  return data;
}