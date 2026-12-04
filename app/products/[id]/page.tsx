import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { decantSizes, products } from "@/lib/products";
import ProductGallery from "./product-gallery";
import ContactLinks from "@/app/contact-links";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return products.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) return { title: "Fragrance not found — ZARQ" };
  return { title: `${product.name} by ${product.brand} — ZARQ`, description: product.description };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = products.find((item) => item.id === id);
  if (!product) notFound();

  return (
    <main className="min-h-screen">
      <header className="border-b border-black/[0.06] px-5 sm:px-8 lg:px-14">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between gap-5">
          <a href="/" aria-label="ZARQ home" className="serif text-[31px] font-semibold tracking-[0.16em]">ZARQ</a>
          <a href="/#bestsellers" className="flex items-center gap-2 text-[10px] uppercase tracking-[0.12em] hover:text-zarq-gold"><ArrowLeft size={14} />Back to collection</a>
        </div>
      </header>
      <div className="product-page-enter mx-auto max-w-[1440px] px-5 py-8 sm:px-8 sm:py-12 lg:px-14 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap gap-2 text-[10px] text-black/50">
          <a href="/#bestsellers" className="hover:text-zarq-gold">Collection</a><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
        </nav>
        <article className="grid items-start gap-8 md:grid-cols-2 md:gap-12 lg:gap-20">
          <ProductGallery id={product.id} name={product.name} brand={product.brand} image={product.image} decantImage={product.decantImage} />
          <div className="py-2 md:py-6">
            <p className="eyebrow">{product.brand}</p>
            <h1 className="serif mt-4 text-5xl leading-[1.02] sm:text-6xl">{product.name}</h1>
            <p className="mt-5 inline-block border border-zarq-gold/35 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-zarq-gold">{product.family} fragrance</p>
            <section className="mt-6 bg-[#f0ebe3]/60 p-5" aria-labelledby="decant-size-heading">
              <h2 id="decant-size-heading" className="text-[10px] font-semibold uppercase tracking-[0.14em]">Available as decant bottles</h2>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {decantSizes.map((ml) => <div key={ml} className="border border-zarq-gold/30 bg-zarq-ivory px-4 py-3"><p className="serif text-3xl">{ml} ml</p><p className="mt-1 text-[10px] text-black/55">Decant bottle</p></div>)}
              </div>
              <p className="mt-3 text-[11px] leading-6 text-black/60">{product.name}, decanted into 5 ml and 10 ml bottles. Prices coming soon.</p>
            </section>
            <p className="mt-7 text-sm leading-8 text-black/65">{product.description}</p>
            <section className="mt-8 border-t border-black/10 pt-6" aria-labelledby="scent-notes-heading">
              <h2 id="scent-notes-heading" className="serif text-3xl">Scent notes</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {product.notes.split(", ").map((note) => <li key={note} className="bg-[#f0ebe3] px-3 py-2 text-[11px] text-black/65">{note}</li>)}
              </ul>
            </section>
            <section className="mt-8 border-t border-black/10 pt-6" aria-labelledby="wear-heading">
              <h2 id="wear-heading" className="serif text-3xl">When to wear it</h2>
              <p className="mt-3 text-sm leading-7 text-black/60">{product.wear}</p>
            </section>
            <section className="mt-8 border-t border-black/10 pt-6" aria-labelledby="availability-heading">
              <h2 id="availability-heading" className="serif text-3xl">Sizes & pricing</h2>
              {product.sizes.length ? <ul className="mt-3 space-y-2 text-sm text-black/60">{product.sizes.map((size) => <li key={size.ml}>{size.ml} ml — {new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR", maximumFractionDigits: 0 }).format(size.price)}</li>)}</ul> : <p className="mt-3 text-sm leading-7 text-black/60">Available in 5 ml and 10 ml decant bottles. Prices will be shared soon.</p>}
              <a href="/#bestsellers" className="mt-6 inline-flex items-center gap-4 bg-zarq-black px-5 py-3 text-[10px] uppercase tracking-[0.12em] text-white transition-colors hover:bg-zarq-gold">Explore the collection<ArrowUpRight size={14} /></a>
            </section>
            <section className="mt-8 border-t border-black/10 pt-6" aria-labelledby="contact-heading">
              <h2 id="contact-heading" className="serif mb-4 text-3xl">Get in touch</h2>
              <ContactLinks productName={product.name} />
            </section>
          </div>
        </article>
      </div>
    </main>
  );
}
