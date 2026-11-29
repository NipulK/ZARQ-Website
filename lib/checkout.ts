import type { FragranceProduct } from "@/lib/products";

export type OrderLine = {
  product: FragranceProduct;
  ml: number;
  price: number;
  quantity: number;
};

export function createWhatsAppOrderUrl(lines: OrderLine[], total: number) {
  const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "";
  const formatPrice = (amount: number) =>
    new Intl.NumberFormat("en-LK", {
      style: "currency",
      currency: "LKR",
      maximumFractionDigits: 0,
    }).format(amount);
  const message = [
    "Hello ZARQ, I'd like to order:",
    ...lines.map(
      (line) =>
        `- ${line.product.name} (${line.ml} ml) x ${line.quantity} — ${formatPrice(line.price * line.quantity)}`,
    ),
    `Total: ${formatPrice(total)}`,
  ].join("\n");

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
