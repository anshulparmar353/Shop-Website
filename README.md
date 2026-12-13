# Jay Ranjeet Electronics — Static Product Catalogue

A zero-cost, fully static product showcase and catalogue website for **Jay Ranjeet Electronics** (Manas Bhavan, Ashta, District Sehore, Madhya Pradesh, India).

This site is built for browsing products, categories, specifications, variants, and store contact details. It contains **no backend, database, authentication, shopping cart, or payment flows**, and deploys cleanly to **Cloudflare Pages Free** via Next.js static export (`output: "export"`).

---

## Tech Stack

- **Framework:** Next.js 16 (`output: "export"`, App Router)
- **Language:** TypeScript (strict)
- **UI & Styling:** React 19, Tailwind CSS v4 (`@tailwindcss/turbopack`), shadcn/ui + Base UI, Lucide React
- **Animations:** Motion (`motion/react` with `reducedMotion="user"`)

---

## Local Development

Install dependencies and start the development server:

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Managing Catalogue Content

All catalogue data lives locally in TypeScript files — no database or API server is required.

### 1. Categories & Brands

- **Categories:** Edit [lib/data/categories.ts](lib/data/categories.ts) (`CATEGORIES`) to update category names, slugs, descriptions, or preview images.
- **Brands:** Edit [lib/data/brands.ts](lib/data/brands.ts) (`BRANDS`) to maintain available brand labels.

### 2. Products

Edit [lib/data/products.ts](lib/data/products.ts) (`PRODUCTS`):

- Set `pricingType: "fixed"` with a numeric `price` (and optional lower `discountedPrice`), or `pricingType: "contact"` with `price: null` and `discountedPrice: null` to display **Contact for Price**.
- Set `availability` to `"in_stock"`, `"out_of_stock"`, or `"contact_for_availability"`.
- Set `featured: true` on up to four products to display them on the homepage.
- Add `specifications` (`{ label, value }`) and `variants` (`{ id, variantName, variantValue, priceAdjustment }`).
- Remove `isDemo: true` once verified shop inventory replaces the demo listings.

### 3. Product Images

- Store product images locally under `public/images/products/`.
- Reference them in `lib/data/products.ts` using root-relative paths such as `"/images/products/my-product.webp"` (or `.jpg`, `.png`, `.svg`) with accurate `width` and `height`.
- Static export uses `images: { unoptimized: true }` in [next.config.ts](next.config.ts).

### 4. Phone & WhatsApp Contact Numbers

Update `STORE_INFO.contact` in [lib/constants/store.ts](lib/constants/store.ts):

```ts
contact: {
  phoneNumber: "+91XXXXXXXXXX",
  whatsappNumber: "91XXXXXXXXXX",
}
```

- `Call Shop` buttons automatically generate `tel:` links from `phoneNumber`.
- `WhatsApp Enquiry` buttons automatically generate `https://wa.me/<number>?text=...` links and include the product name on product detail pages.
- Leave either value as `null` to keep its button disabled as a placeholder.

---

## Static Build & Verification

Run linting, type checking, and the static export build:

```bash
npm run lint
npx tsc --noEmit
npm run build
```

`npm run build` outputs the static site to `out/` (including `out/index.html`, `out/404.html`, `out/products/index.html`, `out/categories/<slug>/index.html`, and `out/products/<slug>/index.html`).

---

## Cloudflare Pages Deployment (Free Tier)

1. Push this repository to a GitHub repository (`main` branch).
2. In **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**, select the repository.
3. Configure the build settings:
   - **Framework preset:** `Next.js (Static HTML Export)`
   - **Production branch:** `main`
   - **Build command:** `npx next build`
   - **Build output directory:** `out`
4. Deploy to receive a free `*.pages.dev` URL with zero runtime servers or paid add-ons.
