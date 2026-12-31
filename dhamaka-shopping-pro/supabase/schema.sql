create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  description text not null default '',
  category text not null default 'Other',
  retailer text not null check (retailer in ('Amazon India','Flipkart','Other')),
  affiliate_url text not null,
  image_url text not null default 'https://placehold.co/600x600?text=Product',
  price_label text not null default 'See retailer for current price',
  previous_price_label text,
  discount_label text,
  badge text,
  featured boolean not null default false,
  active boolean not null default true,
  seo_title text,
  seo_description text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.affiliate_clicks (
  id bigint generated always as identity primary key,
  product_id uuid references public.products(id) on delete set null,
  retailer text not null,
  clicked_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.admins enable row level security;
alter table public.affiliate_clicks enable row level security;

create policy "Public reads active products"
  on public.products for select
  using (active = true or exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Admins insert products"
  on public.products for insert to authenticated
  with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Admins update products"
  on public.products for update to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()))
  with check (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Admins delete products"
  on public.products for delete to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

create policy "Admin reads own admin record"
  on public.admins for select to authenticated
  using (user_id = auth.uid());

create policy "Anyone can record affiliate click"
  on public.affiliate_clicks for insert
  with check (true);

create policy "Admins read click stats"
  on public.affiliate_clicks for select to authenticated
  using (exists (select 1 from public.admins a where a.user_id = auth.uid()));

-- After creating your admin account in Supabase Auth, add its UUID:
-- insert into public.admins (user_id) values ('YOUR_AUTH_USER_UUID');

-- Optional demo data (replace these listings and affiliate URLs before launch):
insert into public.products
(slug,title,description,category,retailer,affiliate_url,image_url,price_label,badge,featured,active)
values
('sample-wireless-headphones','Wireless Bluetooth Headphones','Sample product. Replace with accurate retailer-approved listing and unique affiliate URL.','Electronics','Amazon India','https://www.amazon.in/','https://placehold.co/600x600/f1f5f9/0f172a?text=Headphones','See retailer for current price','Popular',true,true),
('sample-smart-watch','Smart Watch & Fitness Tracker','Sample product. Product data and price are not live.','Electronics','Flipkart','https://www.flipkart.com/','https://placehold.co/600x600/f1f5f9/0f172a?text=Smart+Watch','See retailer for current price','Trending',true,true),
('sample-kitchen','Kitchen Essentials','Sample product. Replace before publishing.','Home & Kitchen','Amazon India','https://www.amazon.in/','https://placehold.co/600x600/f1f5f9/0f172a?text=Kitchen','See retailer for current price',null,false,true)
on conflict (slug) do nothing;
