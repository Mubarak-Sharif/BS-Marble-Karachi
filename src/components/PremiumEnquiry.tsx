import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWhatsAppOrderUrl } from "@/lib/product-presentation";
import { isValidQuantity, MAX_QUANTITY_SQFT } from "@/lib/quantity";

export default function PremiumEnquiry({ productName }: { productName: string }) {
  const [area, setArea] = useState("");
  const [city, setCity] = useState("");
  return (
    <form id="premium-enquiry" aria-label="Premium rate enquiry" className="scroll-mt-20 space-y-4 rounded-2xl bg-primary/10 p-4 md:p-5" onSubmit={event => {
      event.preventDefault();
      if (!isValidQuantity(area)) { event.currentTarget.querySelector<HTMLInputElement>("#enquiry-area")?.focus(); return; }
      if (!city.trim()) { event.currentTarget.querySelector<HTMLInputElement>("#enquiry-city")?.focus(); return; }
      window.open(getWhatsAppOrderUrl(productName, 0, Number(area), city), "_blank", "noopener,noreferrer");
    }}>
      <div><h2 className="font-heading text-2xl font-semibold text-primary">Get your premium marble rate</h2><p className="mt-1 text-xs leading-relaxed text-muted-foreground">Enter your area and city to request the rate on WhatsApp.</p></div>
      <div className="grid grid-cols-2 gap-3">
        <div><label htmlFor="enquiry-area" className="text-xs font-medium">Required area (sqft) *</label><input id="enquiry-area" required type="number" inputMode="decimal" min="1" max={MAX_QUANTITY_SQFT} step="any" placeholder="e.g. 250" value={area} onChange={e => setArea(e.target.value)} className="mt-2 min-h-12 w-full rounded-xl bg-card px-3 text-sm" /></div>
        <div><label htmlFor="enquiry-city" className="text-xs font-medium">City *</label><input id="enquiry-city" required pattern={".*\\S.*"} autoComplete="address-level2" placeholder="e.g. Karachi" value={city} onChange={e => setCity(e.target.value)} className="mt-2 min-h-12 w-full rounded-xl bg-card px-3 text-sm" /></div>
      </div>
      <Button type="submit" className="min-h-12 w-full gap-2 gold-gradient text-primary-foreground"><MessageCircle className="h-5 w-5" aria-hidden="true" />Rate ke liye WhatsApp karein</Button>
    </form>
  );
}
