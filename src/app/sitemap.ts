import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/products";
export default async function sitemap():Promise<MetadataRoute.Sitemap>{const base=process.env.NEXT_PUBLIC_SITE_URL||"https://example.com";const products=await getProducts();return [{url:base,lastModified:new Date()},{url:`${base}/about`},{url:`${base}/privacy`},{url:`${base}/terms`},{url:`${base}/contact`},...products.map(p=>({url:`${base}/products/${p.slug}`,lastModified:new Date()}))];}
