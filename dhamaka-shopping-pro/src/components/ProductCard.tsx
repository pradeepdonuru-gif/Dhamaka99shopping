import type { Product } from "@/lib/products";
export default function ProductCard({ product }: { product: Product }) {
  return <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
    <a href={`/products/${product.slug}`} className="relative block bg-slate-100">
      {product.badge && <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white">{product.badge}</span>}
      <img src={product.image_url} alt={product.title} className="aspect-square w-full object-cover" loading="lazy"/>
    </a>
    <div className="p-4">
      <p className="text-xs font-semibold text-slate-500">{product.category}</p>
      <a href={`/products/${product.slug}`}><h3 className="mt-2 line-clamp-2 min-h-12 font-bold hover:text-orange-600">{product.title}</h3></a>
      {product.discount_label && <span className="mt-2 inline-block rounded bg-rose-50 px-2 py-1 text-xs font-bold text-rose-700">{product.discount_label}</span>}
      <p className="mt-3 font-semibold">{product.price_label}</p>
      <p className="mt-1 text-xs text-slate-500">Retailer: {product.retailer}</p>
      <a href={`/go/${product.id}`} target="_blank" rel="sponsored nofollow noopener noreferrer" className="mt-4 block rounded-xl bg-orange-500 px-3 py-3 text-center text-sm font-bold text-white hover:bg-orange-600">Check retailer offer ↗</a>
      <p className="mt-2 text-[11px] leading-4 text-slate-500">We may earn a commission from qualifying purchases.</p>
    </div>
  </article>;
}
