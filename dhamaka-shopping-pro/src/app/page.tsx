import ProductCard from "@/components/ProductCard";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

export default async function Home({ searchParams }: { searchParams: Promise<{ q?: string; category?: string }> }) {
  const params = await searchParams;
  const q = (params.q ?? "").toLowerCase().trim();
  const category = params.category ?? "All";
  const products = await getProducts();
  const categories = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = products.filter((p) =>
    (!q || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(q)) &&
    (category === "All" || p.category === category)
  );
  return <main className="min-h-screen bg-slate-50">
    <div className="bg-slate-950 px-4 py-2 text-center text-xs text-white sm:text-sm">Discover products and offers from shopping stores you know</div>
    <header className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 py-4">
        <a href="/" className="text-2xl font-black tracking-tight text-orange-600">Dhamaka<span className="text-slate-900">Shopping</span></a>
        <form action="/" className="order-3 flex w-full overflow-hidden rounded-xl border bg-slate-50 sm:order-2 sm:ml-auto sm:w-2/5">
          <input name="q" defaultValue={params.q} placeholder="Search products and deals..." className="w-full bg-transparent px-4 py-3 outline-none"/>
          <button className="bg-orange-500 px-5 font-semibold text-white hover:bg-orange-600">Search</button>
        </form>
        <a href="#products" className="ml-auto rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white sm:order-3 sm:ml-0">Explore deals</a>
      </div>
      <nav className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3">
        {categories.map((c) => <a key={c} href={`/?category=${encodeURIComponent(c)}`} className={`whitespace-nowrap rounded-full border px-4 py-2 text-sm ${category === c ? "border-orange-500 bg-orange-50 text-orange-700" : "hover:border-orange-500 hover:text-orange-600"}`}>{c}</a>)}
      </nav>
    </header>
    <section className="mx-auto grid max-w-7xl gap-6 px-4 py-8 md:grid-cols-[1.4fr_1fr] md:py-12">
      <div className="flex flex-col justify-center rounded-3xl bg-gradient-to-br from-orange-500 to-rose-600 p-8 text-white md:p-12">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em]">Smart shopping starts here</p>
        <h1 className="max-w-xl text-4xl font-black leading-tight md:text-6xl">Find products. Compare stores. Shop smarter.</h1>
        <p className="mt-5 max-w-lg text-white/90">Explore curated picks and deals from retailers you know and trust.</p>
        <a href="#products" className="mt-8 w-fit rounded-xl bg-white px-6 py-3 font-bold text-orange-700 shadow hover:bg-orange-50">Browse featured picks →</a>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {["🎧 Tech essentials","🏡 Home picks","🎒 Lifestyle","✨ Trending finds"].map((x,i)=><div key={x} className={`rounded-3xl p-5 ${["bg-indigo-100","bg-emerald-100","bg-amber-100","bg-pink-100"][i]}`}><div className="text-xl">{x.split(" ")[0]}</div><h2 className="mt-3 font-bold">{x.substring(2)}</h2><p className="mt-1 text-sm text-slate-600">Discover curated products</p></div>)}
      </div>
    </section>
    <section id="products" className="mx-auto max-w-7xl px-4 pb-14">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><p className="text-sm font-bold uppercase tracking-widest text-orange-600">Curated for you</p><h2 className="mt-1 text-3xl font-black">{q ? `Search: ${params.q}` : "Featured products"}</h2></div><p className="text-sm text-slate-500">{filtered.length} product{filtered.length===1?"":"s"}</p></div>
      {filtered.length ? <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div> : <div className="rounded-2xl border bg-white p-10 text-center"><h3 className="text-xl font-bold">No products found yet</h3><p className="mt-2 text-slate-600">Configure Supabase and add products from the admin panel.</p><a href="/admin/login" className="mt-5 inline-block rounded-lg bg-orange-500 px-5 py-3 font-bold text-white">Admin login</a></div>}
    </section>
    <footer className="border-t bg-white"><div className="mx-auto max-w-7xl px-4 py-8 text-sm text-slate-600"><p className="font-semibold text-slate-900">Affiliate disclosure</p><p className="mt-2 max-w-3xl">This website may earn commissions from qualifying purchases through affiliate links, at no extra cost to you. Retailer prices and availability may change; confirm details on the retailer’s website.</p><p className="mt-3">As an Amazon Associate I earn from qualifying purchases.</p><div className="mt-5 flex gap-4"><a href="/about" className="underline">About</a><a href="/privacy" className="underline">Privacy</a><a href="/terms" className="underline">Terms</a><a href="/contact" className="underline">Contact</a><a href="/admin/login" className="underline">Admin</a></div><p className="mt-5 text-xs">© {new Date().getFullYear()} Dhamaka Shopping. Independent affiliate website; not affiliated with Amazon or Flipkart.</p></div></footer>
  </main>;
}
