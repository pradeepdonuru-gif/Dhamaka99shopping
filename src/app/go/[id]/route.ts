import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await supabaseServer();
  const { data: product } = await supabase.from("products").select("affiliate_url,retailer").eq("id", id).eq("active", true).single();
  if (!product?.affiliate_url) return NextResponse.redirect(new URL("/", process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"));
  await supabase.from("affiliate_clicks").insert({ product_id: id, retailer: product.retailer });
  return NextResponse.redirect(product.affiliate_url, { status: 302 });
}
