# ZARQ product content

The owner confirmed the four-product range shown in the supplied hero artwork. The owner confirmed 5 ml and 10 ml decant sizes on 3 December 2026. Prices are pending; no inventory, bestseller status, free delivery threshold or customer popularity claims are inferred.

Fragrance notes were checked against the following pages on 2 December 2026. The site descriptions are original short summaries. Suggested wearing occasions are editorial guidance, not performance guarantees.

- Hawas Ice: https://rasasionline.com/collections/long-lasting-perfumes/products/hawas-ice
- Hawas Diva: https://www.fragrantica.com/perfume/Rasasi/Hawas-Diva-113190.html
- Khamrah: https://lattafa.com/product/khamrah/
- Odyssey Marshmallow: https://armaf.com/products/odyssey-marshmallow

## Image assets

The original hero and landscape collection image were supplied by the owner and remain in `public/images/`. Four angled product illustrations were created with the built-in image generation tool, using the hero artwork as the reference. These are styled illustrations, not verified photographs of the owner's stock. Prompts are retained in `product-image-prompts.json`; final web assets are in `public/images/products/`.


## Decant gallery

The decant gallery uses AI-generated packaging illustrations for each fragrance. Each asset contains front, atomizer and overhead views of 5 ml and 10 ml bottles. The gallery presents each view separately and includes the original fragrance image as a reference. These are illustrative packaging concepts; final bottle appearance has not been supplied. Full prompts and output paths are recorded in `decant-image-prompts.json`. Generated using the built-in image generation tool.


### Branded decant artwork update — 5 December 2026

The owner supplied four new 1122 × 1402 PNG collages, one per fragrance. These replace the earlier horizontal images in the active product galleries. The complete supplied files are preserved as `public/images/decants/*-branded-views.png`; the gallery renders the individual panels using display regions in `lib/decant-gallery.ts`. Original fragrance bottle references remain unchanged. Source-to-product mappings are recorded in `decant-supplied-images.json`.
