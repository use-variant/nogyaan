# Deploying NoGyaan Website + Waitlist & Founding Connect on Vercel

## What Is Included
- **Static marketing + pricing site**: `index.html`, `pricing.html`, `sections.css`, `pricing.css`, `pricing.js`, `board.js`
- **Vercel Serverless API**: `api/waitlist.js` (`GET` aggregate stats, `POST` Cloud Wishlist & Founding Tier submissions)
- **Supabase Postgres schema**: `supabase-schema.sql`
- **Local full-stack preview server**: `local-dev.mjs` (`npm run dev` inside `website/`, saves test leads to `website/.data/leads.jsonl`)

## 1. Set Up Supabase Table
1. Open your Supabase project -> **SQL Editor**.
2. Paste and run [`supabase-schema.sql`](./supabase-schema.sql).
3. Copy **Project URL** (`SUPABASE_URL`) and **Service Role Key** (`SUPABASE_SERVICE_ROLE_KEY`) from **Project Settings -> API**.

## 2. Set Up Resend Email Alerts
1. Create an API key in [Resend](https://resend.com) (`RESEND_API_KEY`).
2. Set `FOUNDER_NOTIFY_EMAIL` to your inbox where Wishlist & Founding Studio leads should arrive.
3. Keep `RESEND_FROM_EMAIL=NoGyaan Studio <onboarding@resend.dev>` while testing (Resend sends `onboarding@resend.dev` cleanly to your verified account email), or switch to your verified domain sender later.

## 3. Deploy to Vercel
1. Import the GitHub repository in Vercel.
2. In **Project Settings -> General -> Root Directory**, set **`website`**.
3. Leave Build Command empty (static + Vercel `/api/waitlist` Serverless Function auto-detected).
4. Add Environment Variables from [`.env.example`](./.env.example):
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `FOUNDER_NOTIFY_EMAIL`
   - `RESEND_FROM_EMAIL`
   - `FOUNDING_SPOTS_TOTAL` (optional, default `10`)
5. Deploy! Test `https://your-site.vercel.app/pricing` cleanly with both **Join Cloud Wishlist** and **Connect for Founding Tier**.

## 4. Enable Vercel Web Analytics
1. Open your project in the Vercel Dashboard -> **Analytics** tab -> click **Enable** (`index.html` and `pricing.html` already wire `/_vercel/insights/script.js` and `window.va`).
2. Redeploy once after enabling if `https://your-site.vercel.app/_vercel/insights/script.js` returns `404` on the initial deploy.

## 5. Test Locally Before Deploying
```bash
cd website
node local-dev.mjs
```
Open `http://127.0.0.1:3000/pricing.html`. Without cloud env vars set, local test leads save to `website/.data/leads.jsonl` (gitignored).

