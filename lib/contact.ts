export const socialLinks = {
  instagram: "https://www.instagram.com/z__a_r__q/",
  tiktok: "https://www.tiktok.com/@_z_a_r_q_",
};

// Public customer-contact number; deployment may override it at build time.
export const whatsappNumber = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "").replace(/\D/g, "");

export function createWhatsAppContactUrl(productName?: string) {
  if (!whatsappNumber) return null;
  const message = productName
    ? `Hello ZARQ, I'd like to ask about ${productName} in a 5 ml or 10 ml decant bottle.`
    : "Hello ZARQ, I'd like to ask about your 5 ml and 10 ml fragrance decants.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}
