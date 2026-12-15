import { MessageCircle, Phone } from "lucide-react";
import { BUSINESS_WHATSAPP_NUMBER } from "@/lib/product-presentation";

export default function MobileContactBar({ whatsappHref = `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}` }: { whatsappHref?: string }) {
  const local = whatsappHref.startsWith("#");
  return (
    <nav aria-label="Quick contact" className="mobile-contact-bar fixed inset-x-0 z-40 bg-card/95 backdrop-blur-xl px-4 py-3 md:hidden">
      <div className="mx-auto grid max-w-lg grid-cols-2 gap-3">
        <a href={whatsappHref} target={local ? undefined : "_blank"} rel={local ? undefined : "noopener noreferrer"} className="flex min-h-12 items-center justify-center gap-2 rounded-xl gold-gradient text-sm font-semibold text-primary-foreground"><MessageCircle className="h-5 w-5" aria-hidden="true" /> WhatsApp</a>
        <a href="tel:+923405169129" className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-secondary text-sm font-semibold text-foreground"><Phone className="h-5 w-5" aria-hidden="true" /> Call</a>
      </div>
    </nav>
  );
}
