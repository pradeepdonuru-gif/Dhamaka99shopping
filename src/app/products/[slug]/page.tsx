import { getProduct } from "@/lib/products";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = await getProduct(slug);
  return { title: p?.seo_title || (p ? `${p.title} | Dhamaka Shopping` : "Product not found"), description: p?.seo_description || p?.description || "Curated shopping picks and affiliate offers." };
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = await getProduct(slug); if (!p) notFound();
  return <main className="min-h-screen bg-slate-50"><header className="border-b bg-white p-4"><div className="mx-auto max-w-6xl"><a href="/" className="text-xl font-black text-orange-600">Dhamaka Shopping</a></div></header><div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2"><img src={p.image_url} alt={p.title} className="w-full rounded-3xl border bg-white object-cover"/><div><p className="text-sm font-bold uppercase tracking-widest text-orange-600">{p.category}</p><h1 className="mt-3 text-4xl font-black">{p.title}</h1><p className="mt-5 text-2xl font-bold">{p.price_label}</p>{p.previous_price_label&&<p className="mt-1 text-sm text-slate-500">Previous price: {p.previous_price_label}</p>}<p className="mt-6 leading-7 text-slate-700">{p.description}</p><p className="mt-5 text-sm">Retailer: <strong>{p.retailer}</strong></p><a href={`/go/${p.id}`} target="_blank" rel="sponsored nofollow noopener noreferrer" className="mt-8 inline-block rounded-xl bg-orange-500 px-7 py-4 font-bold text-white hover:bg-orange-600">View product at retailer ↗</a><p className="mt-4 text-xs leading-5 text-slate-500">Affiliate disclosure: We may earn a commission from qualifying purchases. Price and availability are controlled by the retailer; please check the retailer page for current details.</p><a href="/" className="mt-8 inline-block text-sm underline">← Back to shopping</a></div></div></main>;
}
