export type CatalogSort = "featured" | "price-asc" | "price-desc";

export interface CatalogProduct {
  price_per_sqft: number | string;
  featured: boolean;
  color?: string | null;
  usage?: string | null;
}

export const isPriceOnRequest = (product: Pick<CatalogProduct, "price_per_sqft">) =>
  !(Number(product.price_per_sqft) > 0);

export function sortCatalogProducts<T extends CatalogProduct>(products: T[], sortBy: CatalogSort): T[] {
  return [...products].sort((a, b) => {
    const aPremium = isPriceOnRequest(a);
    const bPremium = isPriceOnRequest(b);

    if (sortBy === "featured") {
      const group = (product: T, premium: boolean) => premium ? 2 : product.featured ? 0 : 1;
      return group(a, aPremium) - group(b, bPremium);
    }

    if (aPremium !== bPremium) return aPremium ? 1 : -1;
    if (aPremium && bPremium) return 0;

    const difference = Number(a.price_per_sqft) - Number(b.price_per_sqft);
    return sortBy === "price-asc" ? difference : -difference;
  });
}

export function splitFilterValues(value: string | null | undefined): string[] {
  return (value || "")
    .split(",")
    .map(item => item.trim())
    .filter(Boolean);
}

export function matchesFilterValue(value: string | null | undefined, selected: string): boolean {
  const normalized = selected.trim().toLowerCase();
  return splitFilterValues(value).some(item => item.toLowerCase() === normalized);
}

export function getFilterValueCounts(
  products: CatalogProduct[],
  field: "color" | "usage",
): { value: string; count: number }[] {
  const counts = new Map<string, { value: string; count: number }>();

  products.forEach(product => {
    splitFilterValues(product[field]).forEach(value => {
      const key = value.toLowerCase();
      const current = counts.get(key);
      counts.set(key, { value: current?.value || value, count: (current?.count || 0) + 1 });
    });
  });

  return [...counts.values()].sort((a, b) => a.value.localeCompare(b.value));
}
