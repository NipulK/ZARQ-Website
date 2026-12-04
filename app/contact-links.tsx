import { Instagram, MessageCircle, Music2 } from "lucide-react";
import { createWhatsAppContactUrl, socialLinks, whatsappNumber } from "@/lib/contact";

export default function ContactLinks({ light = false, productName }: { light?: boolean; productName?: string }) {
  const whatsappUrl = createWhatsAppContactUrl(productName);
  const linkClass = `inline-flex items-center gap-2 text-sm leading-6 transition-colors ${light ? "text-white/75 hover:text-zarq-champagne" : "text-black/65 hover:text-zarq-gold"}`;
  return (
    <div className="flex flex-col items-start gap-3">
      {whatsappUrl && <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className={linkClass} aria-label={`Message ZARQ on WhatsApp at +${whatsappNumber}`}><MessageCircle size={16} aria-hidden="true" /><span>WhatsApp <span className="block text-xs opacity-75">+{whatsappNumber}</span></span></a>}
      <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className={linkClass}><Instagram size={16} aria-hidden="true" />Instagram</a>
      <a href={socialLinks.tiktok} target="_blank" rel="noopener noreferrer" className={linkClass}><Music2 size={16} aria-hidden="true" />TikTok</a>
    </div>
  );
}
