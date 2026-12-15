export const BUSINESS_WHATSAPP_NUMBER = "923405169129";

const whatsappUrl = (message: string) =>
  `https://wa.me/${BUSINESS_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const formatNumber = (value: number) =>
  value.toLocaleString("en-US", { maximumFractionDigits: 2 });

export function getWhatsAppOrderUrl(name: string, pricePerSqft: number | string, areaSqft?: number, city?: string): string {
  const price = Number(pricePerSqft);
  const area = Number(areaSqft);
  const areaDetail = Number.isFinite(area) && area > 0 ? ` Area: ${formatNumber(area)} sqft.` : "";
  const cityDetail = city?.trim() ? ` City: ${city.trim()}.` : "";
  const message = price > 0
    ? `Assalam o Alaikum, I want to order ${name} (Rs ${price}/sqft).${areaDetail} Please share details.`
    : `Assalam o Alaikum, mujhe ${name} premium marble ka rate chahiye.${areaDetail}${cityDetail} Please rate aur details share kar dein.`;
  return whatsappUrl(message);
}

export interface WhatsAppEstimateDetails {
  productName: string;
  length: number;
  width: number;
  rooms: number;
  baseArea: number;
  wastagePercent: number;
  wastageArea: number;
  totalArea: number;
  rate: number | null;
  materialCost: number | null;
}

export function getWhatsAppEstimateUrl(details: WhatsAppEstimateDetails): string {
  const message = [
    "Assalam o Alaikum, BS Marble Karachi. Please confirm this material estimate:",
    `Product: ${details.productName}`,
    `Dimensions: ${formatNumber(details.length)} ft x ${formatNumber(details.width)} ft`,
    `Rooms: ${formatNumber(details.rooms)}`,
    `Base area: ${formatNumber(details.baseArea)} sqft`,
    `Wastage (${formatNumber(details.wastagePercent)}%): ${formatNumber(details.wastageArea)} sqft`,
    `Total required area: ${formatNumber(details.totalArea)} sqft`,
    `Rate: ${details.rate === null ? "Rate ke liye rabta karein" : `Rs ${formatNumber(details.rate)}/sqft`}`,
    `Estimated material cost: ${details.materialCost === null ? "To be confirmed on WhatsApp" : `Rs ${formatNumber(details.materialCost)}`}`,
    "Final rate and delivery are confirmed on WhatsApp.",
  ].join("\n");
  return whatsappUrl(message);
}

export function getFeaturedProducts<T extends { featured: boolean }>(products: T[]): T[] {
  return products.filter(product => product.featured).slice(0, 6);
}
