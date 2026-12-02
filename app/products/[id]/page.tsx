import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";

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
          <div className="relative overflow-hidden bg-zarq-sand">
            <img src={product.image} alt={`${product.name} by ${product.brand}`} fetchPriority="high" className="aspect-[0.84] w-full object-cover" />
            {product.badge && <span className="absolute left-5 top-5 bg-zarq-ivory/95 px-3 py-2 text-[9px] font-semibold tracking-[0.16em]">{product.badge}</span>}
          </div>
          <div className="py-2 md:py-6">
            <p className="eyebrow">{product.brand}</p>
            <h1 className="serif mt-4 text-5xl leading-[1.02] sm:text-6xl">{product.name}</h1>
            <p className="mt-5 inline-block border border-zarq-gold/35 px-3 py-1.5 text-[10px] uppercase tracking-[0.14em] text-zarq-gold">{product.family} fragrance</p>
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
              {product.sizes.length ? <ul className="mt-3 space-y-2 text-sm text-black/60">{product.sizes.map((size) => <li key={size.ml}>{size.ml} ml — {new Intl.NumberFormat("en-LK", { style: "currency", currency: "LKR", maximumFractionDigits: 0 }).format(size.price)}</li>)}</ul> : <p className="mt-3 text-sm leading-7 text-black/60">Selling sizes and prices will be shared soon.</p>}
              <a href="/#bestsellers" className="mt-6 inline-flex items-center gap-4 bg-zarq-black px-5 py-3 text-[10px] uppercase tracking-[0.12em] text-white transition-colors hover:bg-zarq-gold">Explore the collection<ArrowUpRight size={14} /></a>
            </section>
            <p className="mt-7 text-[10px] text-black/40">Styled product illustration.</p>
          </div>
        </article>
      </div>
    </main>
  );
}
