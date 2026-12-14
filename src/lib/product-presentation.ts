export function getWhatsAppOrderUrl(name: string, pricePerSqft: number | string): string {
  const price = Number(pricePerSqft);
  const message = price > 0
    ? `Assalam o Alaikum, I want to order ${name} (Rs ${price}/sqft). Please share details.`
    : `Assalam o Alaikum, mujhe ${name} premium marble ka rate chahiye. Please rate aur details share kar dein.`;
  return `https://wa.me/923405169129?text=${encodeURIComponent(message)}`;
}

export function getFeaturedProducts<T extends { featured: boolean }>(products: T[]): T[] {
  return products.filter(product => product.featured).slice(0, 6);
}
