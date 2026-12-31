import { supabaseServer } from "@/lib/supabase";

export type Product = {
  id: string; slug: string; title: string; description: string; category: string;
  retailer: "Amazon India" | "Flipkart" | "Other"; affiliate_url: string;
  image_url: string; price_label: string; previous_price_label?: string | null;
  discount_label?: string | null; badge?: string | null; featured: boolean; active: boolean;
  seo_title?: string | null; seo_description?: string | null;
};

export async function getProducts() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) return [] as Product[];
  const supabase = await supabaseServer();
  const { data } = await supabase.from("products").select("*").eq("active", true).order("featured", { ascending: false }).order("created_at", { ascending: false });
  return (data ?? []) as Product[];
}

export async function getProduct(slug: string) {
  const products = await getProducts();
  return products.find((p) => p.slug === slug) ?? null;
}
