import type { FragranceProduct } from "@/lib/products";
import { whatsappNumber } from "@/lib/contact";

export type OrderLine = {
  product: FragranceProduct;
  ml: number;
  price: number;
  quantity: number;
};

export function createWhatsAppOrderUrl(lines: OrderLine[], total: number) {
  const phone = whatsappNumber;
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
