"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";
import { brands, collections, products, scentFamilies, type FragranceProduct } from "@/lib/products";
import { createWhatsAppOrderUrl } from "@/lib/checkout";
import { filterCatalog, type CatalogFilters } from "@/lib/catalog";

type CartLine = {
  product: FragranceProduct;
  ml: number;
  price: number;
  quantity: number;
};

const lkr = (amount: number) =>
  new Intl.NumberFormat("en-LK", {
    style: "currency",
    currency: "LKR",
    maximumFractionDigits: 0,
  }).format(amount);

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="ZARQ home"
      className={`group flex items-center gap-2 ${light ? "text-white" : "text-zarq-black"}`}
    >
      <span className="serif text-[31px] font-semibold leading-none tracking-[0.16em]">ZARQ</span>
      <span className={`mt-1 h-7 w-px ${light ? "bg-white/35" : "bg-black/20"}`} />
      <span className="text-[8px] uppercase leading-[1.45] tracking-[0.16em] opacity-65">
        The art of
        <br />
        fragrance
      </span>
    </a>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-xl text-center" : "max-w-xl"}>
      <p className="eyebrow mb-3">{eyebrow}</p>
      <h2 className="serif text-4xl leading-[0.98] sm:text-5xl">{title}</h2>
      {description && <p className="mt-4 text-sm leading-7 text-black/55">{description}</p>}
    </div>
  );
}

function ProductCard({
  product,
  onAdd,
  wished,
  onWish,
}: {
  product: FragranceProduct;
  onAdd: (product: FragranceProduct, ml: number, price: number) => void;
  wished: boolean;
  onWish: (id: string) => void;
}) {
  const [size, setSize] = useState(product.sizes[1] ?? product.sizes[0]);
  const [detailsHovered, setDetailsHovered] = useState(false);
  const [detailsPinned, setDetailsPinned] = useState(false);
  const detailsOpen = detailsHovered || detailsPinned;
  return (
    <article className="product-card group min-w-0">
      <div className="relative aspect-[0.84] overflow-hidden bg-[#eee8df]">
        <a href={`/products/${product.id}`} aria-label={`View ${product.name} details`} className="block h-full w-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-zarq-gold">
        <img
          src={product.image}
          alt={`${product.name} by ${product.brand}`}
          className="product-image h-full w-full object-cover"
        />
        </a>
        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 bg-[#faf9f6]/90 px-2.5 py-1.5 text-[8px] font-semibold tracking-[0.16em]">
            {product.badge}
          </span>
        )}
        <button
          onClick={() => onWish(product.id)}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-[#faf9f6]/90 transition-colors ${
            wished ? "text-[#a55b50]" : "text-black/65 hover:text-[#a55b50]"
          }`}
        >
          <Heart size={16} fill={wished ? "currentColor" : "none"} strokeWidth={1.5} />
        </button>
      </div>
      <div className="pt-4">
        <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-black/45">{product.brand}</p>
        <div className="mt-1 flex flex-col items-start gap-1 sm:flex-row sm:justify-between sm:gap-2">
          <h3 className="serif text-[22px] leading-tight">{product.name}</h3>
          <p className="whitespace-nowrap pt-1 text-[11px] font-medium">{size ? lkr(size.price) : "Enquire for price"}</p>
        </div>
        <p className="mt-1.5 text-[10px] text-black/50">{product.notes}</p>
        <p className="mt-2 text-[9px] font-medium uppercase tracking-[0.1em] text-zarq-gold">5 ml &amp; 10 ml decants</p>
        {size ? <div className="mt-4 flex items-center gap-2">
          <label className="sr-only" htmlFor={`size-${product.id}`}>Decant size</label>
          <div className="relative flex-1">
            <select
              id={`size-${product.id}`}
              value={size.ml}
              onChange={(event) => {
                const nextSize = product.sizes.find((item) => item.ml === Number(event.target.value));
                if (nextSize) setSize(nextSize);
              }}
              className="h-10 w-full appearance-none border border-black/10 bg-transparent px-3 pr-8 text-[10px] text-black/70 outline-none transition-colors focus:border-zarq-gold"
            >
              {product.sizes.map((item) => (
                <option key={item.ml} value={item.ml}>
                  {item.ml} ml decant — {lkr(item.price)}
                </option>
              ))}
            </select>
            <ChevronDown size={13} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-black/50" />
          </div>
          <button
            onClick={() => onAdd(product, size.ml, size.price)}
            aria-label={`Add ${product.name} ${size.ml} ml to bag`}
            className="grid h-10 w-11 shrink-0 place-items-center bg-zarq-black text-white transition-colors hover:bg-zarq-gold"
          >
            <ShoppingBag size={15} strokeWidth={1.5} />
          </button>
        </div> : (
          <div
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setDetailsHovered(true);
            }}
            onPointerLeave={() => setDetailsHovered(false)}
            className="mt-4 pt-3"
          >
            <button
              type="button"
              onClick={() => {
                setDetailsPinned(!detailsPinned);
                setDetailsHovered(false);
              }}
              aria-expanded={detailsOpen}
              aria-controls={`scent-details-${product.id}`}
              className="flex w-full items-center justify-between gap-2 text-left text-[9px] font-semibold uppercase tracking-[0.12em] hover:text-zarq-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zarq-gold"
            >
              Scent notes & details <ChevronDown size={13} className={`shrink-0 transition-transform duration-700 ${detailsOpen ? "rotate-180" : ""}`} />
            </button>
            <div
              id={`scent-details-${product.id}`}
              className="scent-details-panel"
              data-open={detailsOpen}
              aria-hidden={!detailsOpen}
              inert={!detailsOpen}
            >
            <div className="min-h-0 overflow-hidden">
            <p className="mt-3 text-[11px] leading-6 text-black/60">{product.description}</p>
            <p className="mt-2 text-[9px] leading-5 text-zarq-gold">{product.wear}</p>
            <p className="mt-3 text-[9px] leading-5 text-black/50">Available in 5 ml and 10 ml decant bottles. Prices coming soon. Save this fragrance to your wishlist to find it again.</p>
            </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export default function Storefront({ initialFilters }: { initialFilters: CatalogFilters }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishes, setWishes] = useState<string[]>([]);
  const [search, setSearch] = useState(initialFilters.search);
  const [activeFamily, setActiveFamily] = useState(initialFilters.family);
  const [activeBrand, setActiveBrand] = useState(initialFilters.brand);
  const [sort, setSort] = useState(initialFilters.sort);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const selectFamily = (family: string) => {
    setWishlistOpen(false);
    setActiveFamily(family);
    setActiveBrand("All brands");
    setSearch("");
  };

  const clearFilters = () => { selectFamily("All scents"); setSort("featured"); };
  const hasActiveFilters = activeFamily !== "All scents" || activeBrand !== "All brands" || search.trim() !== "" || sort !== "featured";

  const filteredProducts = useMemo(() => filterCatalog({
    family: activeFamily, brand: activeBrand, search, sort,
  }), [activeBrand, activeFamily, search, sort]);

  const addToCart = (product: FragranceProduct, ml: number, price: number) => {
    setCart((current) => {
      const existing = current.find((line) => line.product.id === product.id && line.ml === ml);
      if (existing) {
        return current.map((line) =>
          line.product.id === product.id && line.ml === ml
            ? { ...line, quantity: line.quantity + 1 }
            : line,
        );
      }
      return [...current, { product, ml, price, quantity: 1 }];
    });
    setNotice(`${product.name} added to your bag`);
    window.setTimeout(() => setNotice(""), 2400);
  };

  const changeQuantity = (id: string, ml: number, change: number) => {
    setCart((current) =>
      current
        .map((line) =>
          line.product.id === id && line.ml === ml
            ? { ...line, quantity: line.quantity + change }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  };

  const toggleWish = (id: string) => {
    setWishes((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  const cartCount = cart.reduce((total, line) => total + line.quantity, 0);
  const cartTotal = cart.reduce((total, line) => total + line.price * line.quantity, 0);
  const displayProducts = wishlistOpen
    ? products.filter((product) => wishes.includes(product.id))
    : filteredProducts;

  return (
    <main id="top">
      <div className="bg-zarq-black px-4 py-2 text-center text-[9px] tracking-[0.1em] text-white/85 sm:text-[10px]">
        THE ZARQ COLLECTION · RASASI · LATTAFA · ARMAF
      </div>

      <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-zarq-ivory/95 backdrop-blur-md">
        <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14">
          <div className="flex items-center gap-10">
            <Logo />
            <nav className="hidden items-center gap-7 md:flex">
              <a href="#collection" className="text-[10px] tracking-[0.08em] text-black/70 transition-colors hover:text-zarq-gold">Discover</a>
              <a href="#bestsellers" className="text-[10px] tracking-[0.08em] text-black/70 transition-colors hover:text-zarq-gold">Shop all</a>
              <a href="#brands" className="text-[10px] tracking-[0.08em] text-black/70 transition-colors hover:text-zarq-gold">Our brands</a>
              <a href="#about" className="text-[10px] tracking-[0.08em] text-black/70 transition-colors hover:text-zarq-gold">Our story</a>
            </nav>
          </div>
          <div className="flex items-center gap-1">
            <button
              onClick={() => {
                setWishlistOpen(false);
                document.getElementById("bestsellers")?.scrollIntoView({ behavior: "smooth" });
                window.setTimeout(() => document.getElementById("product-search")?.focus(), 450);
              }}
              aria-label="Search fragrances"
              className="grid h-10 w-10 place-items-center text-black/75 transition-colors hover:text-zarq-gold"
            >
              <Search size={18} strokeWidth={1.5} />
            </button>
            <button
              onClick={() => {
                setWishlistOpen(true);
                setCartOpen(false);
                document.getElementById("bestsellers")?.scrollIntoView({ behavior: "smooth" });
              }}
              aria-label={`Wishlist, ${wishes.length} items`}
              className="relative grid h-10 w-10 place-items-center text-black/75 transition-colors hover:text-zarq-gold"
            >
              <Heart size={18} strokeWidth={1.5} />
              {wishes.length > 0 && <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-zarq-gold px-1 text-[8px] text-white">{wishes.length}</span>}
            </button>
            <button
              onClick={() => setCartOpen(true)}
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative grid h-10 w-10 place-items-center text-black/75 transition-colors hover:text-zarq-gold"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
              {cartCount > 0 && <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-zarq-gold px-1 text-[8px] text-white">{cartCount}</span>}
            </button>
            <button
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              className="ml-1 grid h-10 w-10 place-items-center md:hidden"
            >
              {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-black/5 bg-zarq-ivory md:hidden"
            >
              <div className="flex flex-col px-6 py-3">
                {[["Discover", "#collection"], ["Shop all", "#bestsellers"], ["Our brands", "#brands"], ["Our story", "#about"]].map(([label, href]) => (
                  <a key={href} href={href} onClick={() => setMobileMenuOpen(false)} className="border-b border-black/5 py-3 text-xs">{label}</a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <section className="relative min-h-[600px] overflow-hidden bg-[#efe9e0] lg:min-h-[660px]">
        <div className="mx-auto grid min-h-[600px] max-w-[1440px] grid-cols-1 lg:min-h-[660px] lg:grid-cols-[0.88fr_1.12fr]">
          <div className="relative z-10 flex flex-col justify-center px-6 pb-12 pt-16 sm:px-12 lg:px-16 lg:py-20 xl:px-24">
            <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-zarq-gold" />Four scents. Your signature.</p>
            <h1 className="serif mt-7 max-w-[590px] text-[58px] leading-[0.88] tracking-[-0.035em] sm:text-[76px] lg:text-[88px]">
              Luxury in
              <br />
              Every <span className="italic text-zarq-gold">Drop.</span>
            </h1>
            <p className="mt-7 max-w-[390px] text-[13px] leading-7 text-black/60 sm:text-sm">
              Fresh Hawas Ice. Expressive Hawas Diva. Warm Khamrah. Sweet Odyssey Marshmallow. Explore four fragrances with a character all their own.
            </p>
            <a href="#bestsellers" className="mt-8 inline-flex w-fit items-center gap-5 bg-zarq-black px-6 py-4 text-[9px] font-semibold uppercase tracking-[0.17em] text-white transition-colors hover:bg-zarq-gold">
              Explore collection <ArrowRight size={15} />
            </a>
            <div className="mt-12 flex items-center gap-3 text-[8px] uppercase tracking-[0.15em] text-black/45">
              <Sparkles size={14} className="text-zarq-gold" strokeWidth={1.5} />
              Fresh, floral, warm or sweet. Find your favourite.
            </div>
          </div>
          <div className="relative min-h-[340px] overflow-hidden lg:min-h-full">
            <img
              src="/images/hero-fragrance-still-life.png"
              alt="Rasasi Hawas Ice, Hawas Diva, Lattafa Khamrah and Armaf Odyssey Marshmallow displayed on sunlit stone"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#efe9e0]/20 via-transparent to-black/10 lg:from-[#efe9e0]/10" />
            <div className="absolute bottom-7 right-6 max-w-[150px] border-l border-white/65 pl-3 text-white sm:bottom-10 sm:right-10">
              <p className="serif text-xl">Four distinct personalities.</p>
              <p className="mt-1 text-[8px] uppercase tracking-[0.18em] text-white/75">The ZARQ collection</p>
            </div>
          </div>
        </div>
        <a href="#collection" aria-label="Scroll to discover collections" className="absolute bottom-8 left-[max(24px,calc((100vw-1320px)/2))] hidden items-center gap-2 text-[8px] uppercase tracking-[0.17em] text-black/45 lg:flex">
          Scroll to discover <ArrowDown size={13} />
        </a>
      </section>

      <section id="collection" className="px-5 py-20 sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <SectionHeading eyebrow="A scent for every story" title="Find your fragrance." />
            <a href="#bestsellers" className="group flex items-center gap-3 pb-1 text-[9px] font-semibold uppercase tracking-[0.14em]">
              Explore all scents <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {collections.map((collection, index) => (
              <a
                key={collection.title}
                href={`/?family=${encodeURIComponent(collection.family)}#bestsellers`}
                onClick={(event) => {
                  event.preventDefault();
                  selectFamily(collection.family);
                  document.getElementById("bestsellers")?.scrollIntoView({ behavior: "smooth" });
                }}
                className={`group relative h-[300px] overflow-hidden bg-zarq-sand sm:h-[360px] ${index === 1 ? "sm:mt-8" : ""}`}
              >
                <img src={collection.image} alt="" className="product-image h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white sm:bottom-8 sm:left-8">
                  <p className="text-[8px] uppercase tracking-[0.2em] text-white/75">{collection.subtitle}</p>
                  <h3 className="serif mt-2 text-3xl">{collection.title}</h3>
                  <span className="mt-3 inline-flex items-center gap-2 text-[8px] uppercase tracking-[0.16em]">Discover <ArrowRight size={13} /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-black/[0.06] bg-[#f2eee8] px-5 py-7 sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-6 sm:grid-cols-4 sm:gap-4">
          {[
            ["01", "Four distinct scents", "A focused collection, easy to explore"],
            ["02", "Find your scent", "Fresh, floral, amber and gourmand"],
            ["03", "Know the notes", "Discover the character of every fragrance"],
            ["04", "Three fragrance houses", "Rasasi, Lattafa and Armaf"],
          ].map(([number, title, copy]) => (
            <div key={number} className="flex gap-3">
              <span className="serif text-xl text-zarq-gold">{number}</span>
              <div>
                <p className="text-[10px] font-semibold">{title}</p>
                <p className="mt-1 text-[9px] leading-5 text-black/50">{copy}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="bestsellers" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-24 lg:px-14">
        <div className="mx-auto max-w-[1320px]">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow={wishlistOpen ? "Saved just for you" : "Meet the collection"}
              title={wishlistOpen ? "Your wishlist." : "Four ways to make it yours."}
              description={wishlistOpen ? "The scents you have saved for a little later." : "Discover your fragrance in 5 ml and 10 ml decant bottles. Explore the notes, mood and character of every scent."}
            />
            {wishlistOpen && (
              <button onClick={() => setWishlistOpen(false)} className="w-fit text-[9px] font-semibold uppercase tracking-[0.15em] underline underline-offset-4">Back to collection</button>
            )}
          </div>
          <div className="mt-8 flex flex-col gap-4 border-y border-black/10 py-4 xl:flex-row xl:items-center xl:justify-between">
            <div role="group" aria-label="Filter by scent family" className="flex min-w-0 flex-wrap gap-2 xl:flex-1">
              {scentFamilies.map((family) => (
                <button
                  key={family}
                  type="button"
                  aria-pressed={activeFamily === family && !wishlistOpen}
                  aria-controls="fragrance-results"
                  onClick={() => selectFamily(family)}
                  className={`shrink-0 whitespace-nowrap px-4 py-2 text-[9px] uppercase tracking-[0.13em] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zarq-gold ${
                    activeFamily === family && !wishlistOpen ? "bg-zarq-black text-white" : "border border-black/10 text-black/60 hover:border-zarq-gold"
                  }`}
                >
                  {family} ({family === "All scents" ? products.length : products.filter((product) => product.family === family).length})
                </button>
              ))}
            </div>
            <div role="search" aria-label="Filter fragrances" className="flex min-w-0 flex-wrap gap-2 lg:shrink-0">
              <label className="relative min-w-[140px] flex-1 lg:w-[200px]">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-black/40" />
                <input
                  id="product-search"
                  name="search"
                  type="search"
                  value={search}
                  onChange={(event) => { setWishlistOpen(false); setSearch(event.target.value); }}
                  placeholder="Search fragrance..."
                  aria-label="Search fragrances"
                  className="h-9 w-full border border-black/10 bg-transparent pl-9 pr-3 text-[10px] outline-none focus:border-zarq-gold"
                />
              </label>
              <label className="sr-only" htmlFor="brand-filter">Filter by brand</label>
              <select id="brand-filter" name="brand" value={activeBrand} onChange={(event) => { setWishlistOpen(false); setActiveBrand(event.target.value); }} className="h-9 max-w-[145px] border border-black/10 bg-transparent px-2 text-[9px] outline-none focus:border-zarq-gold">
                {["All brands", ...Array.from(new Set(products.map((product) => product.brand)))].map((brand) => <option key={brand}>{brand}</option>)}
              </select>
              <label className="sr-only" htmlFor="product-sort">Sort products</label>
              <select id="product-sort" name="sort" value={sort} onChange={(event) => { setWishlistOpen(false); setSort(event.target.value); }} className="h-9 border border-black/10 bg-transparent px-2 text-[9px] outline-none focus:border-zarq-gold">
                <option value="featured">Featured</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
                <option value="brand">Brand: A to Z</option>
                {products.some((product) => product.sizes.length) && <>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                </>}
              </select>
              <button type="button" onClick={() => setWishlistOpen(false)} className="h-9 bg-zarq-black px-4 text-[9px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-zarq-gold">Apply</button>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-between gap-4">
            <p role="status" className="text-[10px] text-black/50">
              {displayProducts.length} {displayProducts.length === 1 ? "fragrance" : "fragrances"}{wishlistOpen ? " saved" : activeFamily !== "All scents" ? ` in ${activeFamily}` : " found"}
            </p>
            {!wishlistOpen && hasActiveFilters && (
              <button type="button" onClick={clearFilters} className="text-[9px] font-semibold uppercase tracking-[0.12em] underline underline-offset-4">Clear filters</button>
            )}
          </div>
          <div id="fragrance-results">
          {displayProducts.length ? (
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4 lg:gap-x-6">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addToCart} wished={wishes.includes(product.id)} onWish={toggleWish} />
              ))}
              <p className="col-span-full text-[9px] text-black/40">Styled product illustrations.</p>
            </div>
          ) : (
            <div className="py-20 text-center">
              <p className="serif text-3xl">{wishlistOpen ? "Your wishlist is waiting." : "No scents found."}</p>
              <p className="mt-2 text-xs text-black/50">{wishlistOpen ? "Tap the heart on a fragrance to save it here." : "Try a different search, brand or scent family."}</p>
              {!wishlistOpen && <button type="button" onClick={clearFilters} className="mt-5 inline-block text-[9px] font-semibold uppercase tracking-[0.15em] underline underline-offset-4">Show all fragrances</button>}
              {wishlistOpen && <button onClick={() => setWishlistOpen(false)} className="mt-5 text-[9px] font-semibold uppercase tracking-[0.15em] underline underline-offset-4">Explore fragrances</button>}
            </div>
          )}
          </div>
        </div>
      </section>

      <section className="bg-zarq-black px-5 py-16 text-white sm:px-8 sm:py-20 lg:px-14">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">A fragrance for every mood</p>
            <h2 className="serif mt-3 max-w-[590px] text-4xl leading-[1.02] sm:text-5xl">Bright days. Warm evenings.<br /><span className="italic text-zarq-champagne">Find your signature.</span></h2>
          </div>
          <a href="#bestsellers" className="inline-flex w-fit items-center gap-5 border border-white/35 px-6 py-4 text-[9px] font-semibold uppercase tracking-[0.17em] transition-colors hover:border-zarq-gold hover:bg-zarq-gold">
            Find your next scent <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <section id="brands" className="px-5 py-16 sm:px-8 lg:px-14">
        <div className="mx-auto max-w-[1320px] text-center">
          <p className="eyebrow">The houses in our collection</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-16">
            {brands.map((brand, index) => (
              <span key={brand} className={`text-center text-[9px] font-semibold tracking-[0.16em] sm:text-[10px] ${index % 2 ? "text-black/45" : "text-black/65"}`}>{brand}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="grid bg-[#efe9e0] md:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden md:min-h-[420px]">
          <img src="/images/hero-perfume-quartet.png" alt="The ZARQ range: Hawas Ice, Hawas Diva, Khamrah and Odyssey Marshmallow" className="absolute inset-0 h-full w-full object-cover" />
        </div>
        <div className="flex flex-col justify-center px-7 py-14 sm:px-12 lg:px-20">
          <SectionHeading eyebrow="A small collection. Plenty of character." title="Your scent, your story." />
          <p className="mt-5 max-w-[430px] text-[12px] leading-7 text-black/60">
            ZARQ brings together four distinctive fragrances from Rasasi, Lattafa and Armaf. From the crisp freshness of Hawas Ice and the fruity florals of Hawas Diva to the spiced warmth of Khamrah and the creamy sweetness of Odyssey Marshmallow, there is a different mood to discover in every bottle.
          </p>
          <a href="#bestsellers" className="group mt-7 inline-flex w-fit items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.15em]">
            Get to know your next scent <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 sm:py-20 lg:px-14">
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-8 border-b border-black/10 pb-12 md:flex-row md:items-end">
          <div className="max-w-[460px]">
            <p className="eyebrow">A note from us</p>
            <h2 className="serif mt-3 text-4xl">Stay close to your next scent.</h2>
            <p className="mt-3 text-xs leading-6 text-black/55">Follow the collection for fragrance notes and updates on decant pricing.</p>
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault();
              if (email.includes("@")) setSubscribed(true);
            }}
            className="flex w-full max-w-[430px] border-b border-black/35 pb-2"
          >
            <label htmlFor="newsletter-email" className="sr-only">Email address</label>
            <input id="newsletter-email" type="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Your email address" className="min-w-0 flex-1 bg-transparent py-2 text-xs outline-none placeholder:text-black/40" />
            <button type="submit" className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.12em] hover:text-zarq-gold">
              {subscribed ? <><Check size={15} /> You&apos;re on the list</> : <>Sign me up <ArrowRight size={14} /></>}
            </button>
          </form>
        </div>
      </section>

      <footer className="bg-zarq-black px-5 pb-7 pt-12 text-white sm:px-8 lg:px-14">
        <div className="mx-auto grid max-w-[1320px] gap-9 border-b border-white/15 pb-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-[245px] text-[10px] leading-6 text-white/55">Hawas Ice, Hawas Diva, Khamrah and Odyssey Marshmallow. Four fragrances, chosen for their distinct character.</p>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-zarq-champagne">Explore</p>
            <div className="mt-4 flex flex-col gap-3 text-[10px] text-white/60">
              <a href="#collection" className="hover:text-white">Collections</a><a href="#bestsellers" className="hover:text-white">All fragrances</a><a href="#brands" className="hover:text-white">Our brands</a>
            </div>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-zarq-champagne">The details</p>
            <div className="mt-4 flex flex-col gap-3 text-[10px] text-white/60">
              <a href="#about" className="hover:text-white">About ZARQ</a><a href="#about" className="hover:text-white">Shipping & delivery</a><a href="#about" className="hover:text-white">FAQs</a>
            </div>
          </div>
          <div>
            <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-zarq-champagne">Say hello</p>
            <p className="mt-4 text-[10px] leading-6 text-white/60">Colombo, Sri Lanka<br />hello@zarq.lk</p>
            <a href="https://wa.me/" target="_blank" rel="noreferrer" className="mt-3 inline-block text-[9px] uppercase tracking-[0.12em] text-white underline underline-offset-4 hover:text-zarq-champagne">Message us on WhatsApp</a>
          </div>
        </div>
        <div className="mx-auto flex max-w-[1320px] flex-col justify-between gap-2 pt-5 text-[8px] tracking-[0.08em] text-white/40 sm:flex-row">
          <span>© 2026 ZARQ. All rights reserved.</span>
          <span>5 ml & 10 ml decants · Prices coming soon</span>
        </div>
      </footer>

      <AnimatePresence>
        {notice && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 bg-zarq-black px-5 py-3 text-[10px] tracking-wide text-white shadow-xl"
          >
            <span className="flex items-center gap-2"><Check size={14} className="text-zarq-champagne" />{notice}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && (
          <motion.div className="fixed inset-0 z-50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button aria-label="Close shopping bag" onClick={() => setCartOpen(false)} className="absolute inset-0 bg-black/45" />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.28 }}
              className="absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-zarq-ivory shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-black/10 px-6 py-5">
                <div><p className="eyebrow">A little luxury</p><h2 className="serif mt-1 text-3xl">Your bag <span className="font-sans text-xs text-black/45">({cartCount})</span></h2></div>
                <button onClick={() => setCartOpen(false)} aria-label="Close bag" className="grid h-9 w-9 place-items-center"><X size={18} /></button>
              </div>
              {cart.length ? (
                <>
                  <div className="flex-1 overflow-y-auto px-6">
                    {cart.map((line) => (
                      <div key={`${line.product.id}-${line.ml}`} className="flex gap-4 border-b border-black/10 py-5">
                        <img src={line.product.image} alt="" className="h-24 w-[76px] object-cover" />
                        <div className="flex min-w-0 flex-1 flex-col justify-between">
                          <div>
                            <p className="text-[8px] uppercase tracking-[0.13em] text-black/45">{line.product.brand}</p>
                            <h3 className="serif mt-1 text-xl">{line.product.name}</h3>
                            <p className="mt-1 text-[9px] text-black/50">{line.ml} ml decant · {lkr(line.price)}</p>
                          </div>
                          <div className="flex items-center gap-3">
                            <button onClick={() => changeQuantity(line.product.id, line.ml, -1)} aria-label="Decrease quantity" className="grid h-6 w-6 place-items-center border border-black/15"><Minus size={11} /></button>
                            <span className="text-[10px]">{line.quantity}</span>
                            <button onClick={() => changeQuantity(line.product.id, line.ml, 1)} aria-label="Increase quantity" className="grid h-6 w-6 place-items-center border border-black/15"><Plus size={11} /></button>
                          </div>
                        </div>
                        <p className="pt-5 text-[10px]">{lkr(line.price * line.quantity)}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t border-black/10 px-6 py-5">
                    <div className="flex justify-between text-xs"><span>Subtotal</span><span>{lkr(cartTotal)}</span></div>
                    <p className="mt-2 text-[9px] leading-5 text-black/45">Delivery and any applicable charges are confirmed at checkout.</p>
                    <a
                      href={createWhatsAppOrderUrl(cart, cartTotal)}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-4 flex w-full items-center justify-center gap-2 bg-zarq-black py-4 text-[9px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-zarq-gold"
                    >
                      Continue with WhatsApp <ArrowRight size={14} />
                    </a>
                    <button onClick={() => setCartOpen(false)} className="mt-3 w-full py-2 text-[9px] uppercase tracking-[0.12em] text-black/55 underline underline-offset-4">Continue exploring</button>
                  </div>
                </>
              ) : (
                <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                  <ShoppingBag size={25} strokeWidth={1} className="text-zarq-gold" />
                  <p className="serif mt-5 text-3xl">Your bag is taking a breather.</p>
                  <p className="mt-2 text-[10px] text-black/50">There&apos;s a scent out there with your name on it.</p>
                  <button onClick={() => { setCartOpen(false); document.getElementById("bestsellers")?.scrollIntoView({ behavior: "smooth" }); }} className="mt-6 bg-zarq-black px-6 py-3 text-[9px] uppercase tracking-[0.15em] text-white">Explore fragrances</button>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
