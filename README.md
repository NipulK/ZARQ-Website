# ZARQ — The Art of Fragrance

A responsive perfume-decant storefront built with Next.js, TypeScript, Tailwind CSS, Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Run `npm run typecheck` and `npm run build` to validate the app.

Local development also supports `http://127.0.0.1:3000`. Its hostname is explicitly listed in `allowedDevOrigins` so Next.js can load its development runtime and hydrate interactive controls. Restart the dev server after changing this setting. If the page renders but buttons do nothing, check the browser console and `.next/dev/logs/next-development.log` for blocked development requests.

## Product collection

The confirmed range is Rasasi Hawas Ice, Rasasi Hawas Diva, Lattafa Khamrah, and Armaf Odyssey Marshmallow. Product notes, descriptions, imagery and collection filters live in `lib/products.ts`.

Selling sizes, selling format (decants or full bottles), prices and availability have not been supplied. Each product therefore has an empty `sizes` array and displays “Enquire for price” with scent details and wishlist support. No sample price is presented as a real price. Add confirmed `{ ml, price }` entries to enable the existing size selection and cart controls. Confirm the selling format and update the size labels before enabling purchases. Price sorting appears once prices exist; name and brand sorting are always available.

The catalog supports scent family, brand, multi-word search, and sorting. Filter controls update the product results in place without navigating or submitting a page request. URL parameters (`family`, `brand`, `search`, `sort`) can still set the initial selection when opening a shared link. Clear filters restores the full collection and Featured order. Hover over “Scent notes & details” for a preview, or click / use Enter to keep it open. Run `npm run test:catalog` to check filtering and sorting.

Angled product images are illustrative AI-generated views based on the owner's supplied hero artwork. Generation prompts and source references are recorded in `docs/product-content-sources.md` and `docs/product-image-prompts.json`. Replace these with verified product photographs when available.

## WhatsApp ordering

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the ZARQ order number using the international country code and digits only (for example, `94...`). The cart creates a prefilled WhatsApp order message with selected scents, sizes, quantities, and the subtotal once prices are configured. Configure the actual business number and confirm checkout/shipping rules before launch.

## Brand assets

The current wordmark is a text treatment. Replace the `Logo` component in `app/page.tsx` with the supplied ZARQ logo asset when it is available in the project.
