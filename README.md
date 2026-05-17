# +(I AM) ROWMAN™

A headless e-commerce site for ROWMAN. Built with **Next.js** (frontend), **Sanity CMS** (content), **Shopify Storefront API** (products & checkout), deployed free on **Cloudflare Pages**.

---

## What's where

```
rowman/
├── app/                    # Next.js pages
│   ├── page.tsx           # Homepage
│   ├── products/[handle]/ # Product detail pages
│   ├── api/cart/          # Cart → Shopify checkout endpoint
│   └── api/subscribe/     # Email capture stub
├── components/            # React UI components
├── lib/
│   ├── sanity.ts          # CMS client + queries
│   └── shopify.ts         # Storefront API + cart
├── sanity/                # Sanity Studio (the admin panel)
│   └── schemas/           # Content types you can edit
├── public/brand/          # Your wordmark, font, cross symbol
└── .env.example           # Template for required env vars
```

---

## The stack — everything except Shopify is free

| Layer | Service | Cost |
|---|---|---|
| Hosting | **Cloudflare Pages** | Free, commercial use OK, unlimited bandwidth |
| CMS | **Sanity** Free tier | Free up to 10K documents, 500GB CDN/month |
| Products & Checkout | **Shopify Basic** | $29/month (the only paid piece) |
| Domain | **Cloudflare Registrar** | ~$10/year for `.com` at cost (skip if you want — site works on a free `*.pages.dev` subdomain) |
| Email forwarding | **Cloudflare Email Routing** | Free |
| Git hosting | **GitHub** | Free |

---

## Setup — step by step

### 1. Install Node.js

You need Node 18 or newer. Download from https://nodejs.org (LTS version).

### 2. Install dependencies

In the project folder, run:
```bash
npm install
cd sanity && npm install && cd ..
```

### 3. Create your Sanity project

1. Sign up at https://www.sanity.io/manage (free)
2. Click **"Create new project"** → name it **"rowman"**
3. Choose dataset name **"production"**
4. From the project dashboard, copy the **Project ID**

### 4. Create your Shopify store

1. Sign up at https://www.shopify.com — choose **Basic plan ($29/mo)**
2. In Shopify admin go to **Settings → Apps and sales channels → Develop apps**
3. Click **"Allow custom app development"** (one-time)
4. Click **"Create an app"** → name it **"Rowman Storefront"**
5. In the app, go to **Configuration → Storefront API integration → Configure**
6. Check these scopes:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_read_product_tags`
   - `unauthenticated_write_checkouts`
   - `unauthenticated_read_checkouts`
7. Click **"Install app"** and copy the **Storefront API access token**

### 5. Set environment variables

Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Edit `.env.local` and fill in:
- `NEXT_PUBLIC_SANITY_PROJECT_ID` → from step 3
- `NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN` → e.g. `rowman.myshopify.com`
- `NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN` → from step 4

Also create `sanity/.env`:
```
SANITY_STUDIO_PROJECT_ID=your_project_id_from_step_3
```

### 6. Run the dev server

In one terminal:
```bash
npm run dev
```
→ Site live at http://localhost:3000

In another terminal:
```bash
npm run sanity:dev
```
→ CMS admin at http://localhost:3333

### 7. Add your first content in Sanity

Open http://localhost:3333 and:
1. Create one **Hero Section** document (the homepage hero)
2. Create one **Philosophy Section** document
3. Add **Philosophy Slides** (referenced by the philosophy section)
4. Create **Journal Entries**, **Patient Files**, **Essential Items** as needed
5. Create one **Site Settings** document for nav, footer, social links

The site auto-refreshes every 60 seconds.

### 8. Add products in Shopify

In Shopify admin → Products → Add product. Important:
- Tag products you want on the homepage with `season-drop`
- Tag essentials with `essentials`
- The "handle" (URL slug, e.g. `purpose-hoodie`) is what you reference from Sanity

### 9. Deploy to Cloudflare Pages

1. Push this repo to GitHub
2. Go to https://dash.cloudflare.com → **Pages** → **Connect to Git**
3. Pick your repo, framework preset: **Next.js**
4. Build command: `npm run build`
5. Build output: `.next`
6. Add the env vars from `.env.local` in the Cloudflare Pages dashboard
7. Deploy → live at `https://rowman.pages.dev` (or your custom domain)

### 10. Deploy the Sanity Studio (optional)

You can host the CMS admin at a sanity.studio subdomain for free:
```bash
cd sanity && npx sanity deploy
```
You'll be prompted for a hostname (e.g. `rowman` → admin lives at `rowman.sanity.studio`).

---

## How content editing works

Once deployed, you'll have **two URLs**:
- **`rowman.world`** (or your domain) — the public site
- **`rowman.sanity.studio`** — the admin panel you log into

In the admin you can edit:
- Hero headline, tagline, buttons, campaign image, new-drop product reference
- Philosophy divider headline + body + all carousel slides
- Journal entries (with rich text + images)
- Patient files (archive with multiple images each)
- Essential items
- Site Settings (nav labels, season copy, join CTA, footer social URLs)

Products live in Shopify. The site pulls them automatically — no duplication.

Changes appear on the live site within 60 seconds (you can lower this in `lib/sanity.ts`).

---

## Brand assets

The `public/brand/` folder contains:
- `wordmark.png` — full `+(I AM) ROWMAN™` mark (used in nav)
- `short-mark.png` — compact `+ROWMAN™` (favicon, mobile)
- `HelveticaNeue-Bold.otf` — your brand font, loaded as `Helvetica Neue Rowman` family
- `cross.svg` — the Greek cross alone (use anywhere)

Change these files to update the brand globally.

---

## Site structure

**Pages:**
- `/` — Homepage (hero → season drop → philosophy divider → journal/files → join)
- `/philosophy` — Full philosophy page with hero, body sections, interactive carousel
- `/ethos` — Four principles page
- `/products/[handle]` — Individual product detail pages

**Scroll-aware navbar:**
At the top of any page, the full nav bar is visible with logo, links, cart, and login. Once the user scrolls past ~200px, the bar fades out and is replaced by a floating centered logo (clicking returns to homepage top) plus a hamburger menu button (opens a full-screen overlay with all nav links at large type).

## Variant selectors — size and color

Products with multiple sizes or colors get **selectors automatically**. The site reads `options` from Shopify (Size, Color, or whatever you name them) and renders them appropriately:

- **Color options** render as **circular swatches**. The site maps common color names ("Black", "Stone", "Cream", "Fuchsia"…) to hex values in `lib/variants.ts` — edit `COLOR_MAP` there to add brand-specific colors. Unknown colors render with a diagonal-stripe placeholder so they don't look broken.
- **Size and other options** render as **pill buttons** (S, M, L, etc.).

The selector is smart about combinations:
- **Combinations that don't exist** (e.g. you only made "Black/M" and "White/L") show as struck-through and disabled
- **Out of stock** combinations show at reduced opacity, still clickable so the user knows the size exists, then "Sold Out" appears on the Add button
- **Low stock** shows "Only 3 left" when Shopify reports `quantityAvailable <= 5`
- **Live price** — the displayed price updates if variants are priced differently

Two places selectors appear:

1. **Product detail page** (`/products/[handle]`) — full-size selectors below the description. Pick options, then "Add to Cart" → drawer opens with the right variant.
2. **Homepage product cards** — compact "Quick Add" button. Single-variant products add in one click. Multi-variant products expand a small popover with size/color, then a second click adds the chosen variant.

Single-variant products skip the selector entirely — the "Add to Cart" button just works.

---

## Cart system — how it works

The cart is **persistent across pages and reloads** using `localStorage` to remember the Shopify cart ID. Architecture:

1. **First add**: user clicks "Add to Cart" → `/api/cart` (action: `create`) → Shopify returns a new cart with an `id` and `checkoutUrl`. The `id` is saved to `localStorage`.
2. **Subsequent adds**: same endpoint (action: `add`) appends a line item to the existing cart.
3. **Page loads**: `CartProvider` reads the cart ID from `localStorage` and re-fetches the latest state from Shopify (handles cases like inventory changes, expired carts).
4. **Update / remove**: drawer quantity buttons hit `/api/cart` with action `update` or `remove`.
5. **Checkout**: the "Proceed to Checkout" button is just a link to `cart.checkoutUrl` — Shopify's hosted, secure, PCI-compliant checkout page.

**Three places to add items**:
- The **product card** on the homepage has an "Add to Cart" button (Quick Add — adds the first available variant)
- The **product detail page** at `/products/[handle]` has a primary "Add to Cart" button
- (Future) Search results, lookbook, etc. — just drop in `<QuickAddButton variantId={...} />`

**The drawer**:
- Slides in from the right with a backdrop blur
- Lists every line item with image, title, variant, price, quantity stepper, and remove button
- Shows subtotal at the bottom
- Has a "Continue Shopping" link to close
- Auto-opens when an item is added (good for confirming the add worked)

---

## Open questions to settle later

- **Patient Login** in the nav — wire up to Shopify customer accounts, or build a Sanity-backed auth flow?
- **Color swatches** — `lib/variants.ts` has hex values for common color names. Add your brand-specific palette there (e.g. if you sell "Patient Stone" or "Archive Bone", add those exact hex values).
- **3D philosophy experience** mentioned in your original spec — not in v1. Add Three.js when ready.
