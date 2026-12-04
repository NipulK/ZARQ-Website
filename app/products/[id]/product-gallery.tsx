"use client";

import { useState } from "react";
import { decantPanels, type DecantPanel } from "@/lib/decant-gallery";

const views = ["Original fragrance", "Front view", "Atomizer view", "Overhead view"];

function DecantView({ src, panel, alt, priority = false }: {
  src: string;
  panel: DecantPanel;
  alt: string;
  priority?: boolean;
}) {
  const landscape = panel.width >= panel.height;
  return (
    <span className="flex h-full w-full items-center justify-center">
      <span className="relative block overflow-hidden" style={{ aspectRatio: `${panel.width} / ${panel.height}`, width: landscape ? "100%" : "auto", height: landscape ? "auto" : "100%" }}>
        <img src={src} alt={alt} fetchPriority={priority ? "high" : "auto"} className="absolute max-w-none" style={{ width: `${1122 / panel.width * 100}%`, height: `${1402 / panel.height * 100}%`, left: `${-panel.x / panel.width * 100}%`, top: `${-panel.y / panel.height * 100}%` }} />
      </span>
    </span>
  );
}

export default function ProductGallery({ id, name, brand, image, decantImage }: {
  id: string;
  name: string;
  brand: string;
  image: string;
  decantImage: string;
}) {
  const [selected, setSelected] = useState(0);
  const galleryId = "product-gallery-image";
  const panel = selected > 0 ? decantPanels[id][selected - 1] : null;

  return (
    <figure className="min-w-0">
      <div id={galleryId} className="relative w-full overflow-hidden bg-[#eee8df]" style={{ aspectRatio: panel ? `${panel.width} / ${panel.height}` : "4 / 5" }}>
        {selected === 0 ? (
          <img key="original" src={image} alt={`${name} by ${brand} — original fragrance bottle for reference`} width={1100} height={1375} fetchPriority="high" className="product-page-enter block h-full w-full object-contain" />
        ) : (
          <div key={selected} className="product-page-enter relative h-full overflow-hidden">
            <DecantView src={decantImage} panel={panel!} alt={`${name} 5 ml and 10 ml decant bottles — ${views[selected].toLowerCase()}`} priority />
          </div>
        )}
        <span className="pointer-events-none absolute left-4 top-4 bg-zarq-ivory/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em]">
          {selected === 0 ? "Original fragrance · reference" : "5 ml & 10 ml decants"}
        </span>
      </div>
      <div role="group" aria-label={`${name} bottle views`} className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
        {views.map((view, index) => (
          <button key={view} type="button" aria-label={`Show ${view.toLowerCase()}`} aria-pressed={selected === index} aria-controls={galleryId} onClick={() => setSelected(index)} className={`min-w-0 border p-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zarq-gold ${selected === index ? "border-zarq-gold" : "border-black/10 hover:border-zarq-gold/60"}`}>
            <span className="relative block aspect-[4/5] overflow-hidden bg-[#eee8df]">
              {index === 0 ? <img src={image} alt="" className="h-full w-full object-contain" /> : <DecantView src={decantImage} panel={decantPanels[id][index - 1]} alt="" />}
            </span>
            <span className="mt-2 block pb-1 text-[8px] leading-4 text-black/60 sm:text-[9px]">{view}</span>
          </button>
        ))}
      </div>
      {selected === 0 && <a href={image} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[10px] text-black/60 underline underline-offset-4 hover:text-zarq-gold">View full-size original fragrance ↗</a>}
      <figcaption className="mt-3 text-[10px] leading-5 text-black/45">Illustrative decant packaging. Bottle appearance may vary. Original fragrance bottle shown for reference.</figcaption>
      <p role="status" aria-live="polite" className="sr-only">{views[selected]} selected for {name}.</p>
    </figure>
  );
}
