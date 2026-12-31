# Dhamaka Shopping Pro — Affiliate Marketplace Starter

A deployable Next.js affiliate shopping site foundation with:
- Premium responsive storefront, category filters and search
- Product detail pages and retailer outbound tracking
- Supabase-backed products and click analytics
- Supabase Auth admin login and product management
- SEO metadata, robots.txt and sitemap
- Affiliate disclosure and legal page starter
- Seed demo products (clearly marked demo)

## Important reality check
“Automatic Amazon/Flipkart product listings” requires approved affiliate accounts, API/feed access where available, and compliance with each retailer's rules. This project does **not scrape** retailer sites or fake live prices. Admin can add/edit products now; connect permitted retailer APIs later using their current documentation and credentials.

## Setup
1. Create a Next.js project:
   ```bash
   npx create-next-app@latest dhamaka-shopping --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
   cd dhamaka-shopping
   ```
2. Install dependencies:
   ```bash
   npm install @supabase/ssr @supabase/supabase-js
   ```
3. Copy this package's `src/`, `supabase/`, `middleware.ts`, and `.env.example` into the generated project. Keep the generated `package.json`, then ensure dependencies above are included.
4. Create a Supabase project at https://supabase.com and run `supabase/schema.sql` in SQL Editor.
5. Add env values from `.env.example` to local `.env.local` and Vercel Project Settings → Environment Variables.
6. In Supabase Authentication, enable email/password and create your admin user. Run the SQL instructions at the bottom of `schema.sql` to add that user's UUID to the `admins` table.
7. Run:
   ```bash
   npm run dev
   ```
8. Visit `/admin/login` and add actual products and unique affiliate URLs.

## Environment variables
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL` (e.g. `https://yourdomain.com`)

## Deploy
Push to GitHub, import repository into https://vercel.com, set the three environment variables, and deploy. Add your custom domain in Vercel and set `NEXT_PUBLIC_SITE_URL` to it.

## Affiliate compliance checklist
- Display clear affiliate disclosure near affiliate links and in footer.
- Amazon Associates required statement: “As an Amazon Associate I earn from qualifying purchases.”
- Use retailer images/data only under permitted terms; don't scrape or hotlink prohibited assets.
- Use retailer-approved API/feed only after approval and access is granted.
- Don't claim a price, discount, availability, rating, or “verified deal” unless you have a reliable permitted source and timestamp.
- Include privacy, terms, contact, and editorial/deal policy pages.
- Demo items are examples. Delete/replace them before public launch.
- Affiliate link click tracking records product ID and timestamp only; configure a privacy notice and consent/legal approach appropriate to your audience.

## Current scope
This is a working code foundation, not a finished registered affiliate business. No retailer API keys, account approvals, email service, product import automation, or live price refresh are bundled. Payment/checkout is not required because customers buy from retailer websites.
