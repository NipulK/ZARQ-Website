# ZARQ — The Art of Fragrance

A responsive perfume-decant storefront built with Next.js, TypeScript, Tailwind CSS, Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` to validate the app.

## Demonstration data

The catalog in `lib/products.ts` is sample inventory and sample pricing in LKR. Replace it with confirmed product, size, price, image, and availability data before taking orders.

The product catalog is kept behind a typed data module so it can later be replaced with a Supabase-backed repository without coupling the storefront components to database details. Cart and wishlist state currently live in the browser session.

## WhatsApp ordering

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the ZARQ order number using the international country code and digits only (for example, `94...`). The cart creates a prefilled WhatsApp order message with selected scents, decant sizes, quantities, and the sample subtotal. Configure the actual business number and confirm checkout/shipping rules before launch.

## Brand assets

The current wordmark is a text treatment. Replace the `Logo` component in `app/page.tsx` with the supplied ZARQ logo asset when it is available in the project.
