export function getWhatsAppOrderUrl(name: string, pricePerSqft: number | string): string {
  const message = `Assalam o Alaikum, I want to order ${name} (Rs ${Number(pricePerSqft)}/sqft). Please share details.`;
  return `https://wa.me/923405169129?text=${encodeURIComponent(message)}`;
}

export function getFeaturedProducts<T extends { featured: boolean }>(products: T[]): T[] {
  return products.filter(product => product.featured).slice(0, 6);
}