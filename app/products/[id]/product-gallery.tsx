"use client";

import { useState } from "react";
import { decantPanels, type DecantPanel } from "@/lib/decant-gallery";

const views = ["All decant views", "Front view", "Atomizer view", "Overhead view", "Original fragrance"];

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
  const panel = selected > 0 && selected < 4 ? decantPanels[id][selected - 1] : null;

  return (
    <figure className="min-w-0">
      <div id={galleryId} className="relative w-full overflow-hidden bg-[#eee8df]" style={{ aspectRatio: panel ? `${panel.width} / ${panel.height}` : "1122 / 1402" }}>
        {selected === 4 ? (
          <img key="original" src={image} alt={`${name} by ${brand} — original fragrance bottle for reference`} className="product-page-enter h-full w-full object-contain" />
        ) : selected === 0 ? (
          <img key="all-views" src={decantImage} width={1122} height={1402} alt={`${name} 5 ml and 10 ml decants — front, atomizer and overhead views`} fetchPriority="high" className="product-page-enter block h-auto w-full" />
        ) : (
          <div key={selected} className="product-page-enter relative h-full overflow-hidden">
            <DecantView src={decantImage} panel={panel!} alt={`${name} 5 ml and 10 ml decant bottles — ${views[selected].toLowerCase()}`} priority />
          </div>
        )}
        <span className="pointer-events-none absolute left-4 top-4 bg-zarq-ivory/95 px-3 py-2 text-[9px] font-semibold uppercase tracking-[0.14em]">
          {selected === 4 ? "Original fragrance · reference" : "5 ml & 10 ml decants"}
        </span>
      </div>
      <div role="group" aria-label={`${name} bottle views`} className="mt-3 grid grid-cols-5 gap-2 sm:gap-3">
        {views.map((view, index) => (
          <button key={view} type="button" aria-label={`Show ${view.toLowerCase()}`} aria-pressed={selected === index} aria-controls={galleryId} onClick={() => setSelected(index)} className={`min-w-0 border p-1 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zarq-gold ${selected === index ? "border-zarq-gold" : "border-black/10 hover:border-zarq-gold/60"}`}>
            <span className="relative block aspect-square overflow-hidden bg-[#eee8df]">
              {index === 4 ? <img src={image} alt="" className="h-full w-full object-contain" /> : index === 0 ? <img src={decantImage} alt="" className="h-full w-full object-contain" /> : <DecantView src={decantImage} panel={decantPanels[id][index - 1]} alt="" />}
            </span>
            <span className="mt-2 block pb-1 text-[8px] leading-4 text-black/60 sm:text-[9px]">{view}</span>
          </button>
        ))}
      </div>
      <a href={selected === 4 ? image : decantImage} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-[10px] text-black/60 underline underline-offset-4 hover:text-zarq-gold">View full-size image ↗</a>
      <figcaption className="mt-3 text-[10px] leading-5 text-black/45">Illustrative decant packaging. Bottle appearance may vary. Original fragrance bottle shown for reference.</figcaption>
      <p role="status" aria-live="polite" className="sr-only">{views[selected]} selected for {name}.</p>
    </figure>
  );
}
