import { products } from "./products";

export type CatalogFilters = { family: string; brand: string; search: string; sort: string };

export function filterCatalog({ family, brand, search, sort }: CatalogFilters) {
  const terms = search.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const filtered = products.filter((product) => {
    const text = `${product.name} ${product.brand} ${product.notes} ${product.family} ${product.description}`.toLowerCase();
    return (family === "All scents" || product.family === family)
      && (brand === "All brands" || product.brand === brand)
      && terms.every((term) => text.includes(term));
  });
  if (sort === "name-asc") return filtered.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "name-desc") return filtered.sort((a, b) => b.name.localeCompare(a.name));
  if (sort === "brand") return filtered.sort((a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name));
  if (sort === "price-low" || sort === "price-high") {
    return filtered.sort((a, b) => {
      const aPrice = a.sizes.length ? Math.min(...a.sizes.map((size) => size.price)) : null;
      const bPrice = b.sizes.length ? Math.min(...b.sizes.map((size) => size.price)) : null;
      if (aPrice === null) return bPrice === null ? 0 : 1;
      if (bPrice === null) return -1;
      return sort === "price-low" ? aPrice - bPrice : bPrice - aPrice;
    });
  }
  return filtered;
}
