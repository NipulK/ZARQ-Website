import Storefront from "./storefront";
import { products, scentFamilies } from "@/lib/products";

export default async function Home({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const value = (key: string, fallback: string) => typeof params[key] === "string" ? params[key] as string : fallback;
  const family = value("family", "All scents");
  const brand = value("brand", "All brands");
  const sort = value("sort", "featured");
  return <Storefront initialFilters={{
    family: scentFamilies.includes(family) ? family : "All scents",
    brand: products.some((product) => product.brand === brand) ? brand : "All brands",
    search: value("search", ""),
    sort: ["featured", "name-asc", "name-desc", "brand", "price-low", "price-high"].includes(sort) ? sort : "featured",
  }} />;
}
