"use client";

import { useState } from "react";

const views = ["Front view", "Atomizer view", "Overhead view", "Original fragrance"];

export default function ProductGallery({ name, brand, image, decantImage }: {
  name: string;
  brand: string;
  image: string;
  decantImage: string;
}) {
  const [selected, setSelected] = useState(0);
  const galleryId = "product-gallery-image";

  return (
    <figure className="min-w-0">
      <div id={galleryId} className="relative aspect-square overflow-hidden bg-[#eee8df]">
        {selected === 3 ? (
          <img key="original" src={image} alt={`${name} by ${brand} — original fragrance bottle for reference`} className="product-page-enter h-full w-full object-contain" />
        ) : (
          <div key={selected} className="product-page-enter relative h-full overflow-hidden">
            <img src={decantImage} alt={`${name} 5 ml and 10 ml decant bottles — ${views[selected].toLowerCase()}`} fetchPriority="high" className="absolute top-0 h-full w-[300%] max-w-none" style={{ left: `${-selected * 100}%` }} />
          </div>
        )}
        <span className="pointer-events-none absolute left-4 top-4 bg-zarq-ivory/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em]">
          {selected === 3 ? "Original fragrance · reference" : "5 ml & 10 ml decants"}
        </span>
      </div>
      <div role="group" aria-label={`${name} bottle views`} className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {views.map((view, index) => (
          <button key={view} type="button" aria-label={`Show ${view.toLowerCase()}`} aria-pressed={selected === index} aria-controls={galleryId} onClick={() => setSelected(index)} className={`min-w-0 border p-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zarq-gold ${selected === index ? "border-zarq-gold" : "border-black/10 hover:border-zarq-gold/60"}`}>
            <span className="relative block aspect-square overflow-hidden bg-[#eee8df]">
              {index === 3 ? <img src={image} alt="" className="h-full w-full object-contain" /> : <img src={decantImage} alt="" className="absolute top-0 h-full w-[300%] max-w-none" style={{ left: `${-index * 100}%` }} />}
            </span>
            <span className="mt-2 block pb-1 text-[8px] leading-4 text-black/60 sm:text-[9px]">{view}</span>
          </button>
        ))}
      </div>
      <figcaption className="mt-3 text-[10px] leading-5 text-black/45">Illustrative decant packaging. Bottle appearance may vary. Original fragrance bottle shown for reference.</figcaption>
      <p role="status" aria-live="polite" className="sr-only">{views[selected]} selected for {name}.</p>
    </figure>
  );
}
