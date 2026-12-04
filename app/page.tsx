import Storefront from "./storefront";

export default function Home() {
  return <Storefront initialFilters={{
    family: "All scents",
    brand: "All brands",
    search: "",
    sort: "featured",
  }} />;
}
