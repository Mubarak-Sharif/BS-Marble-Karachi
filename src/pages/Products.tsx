import { useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useData } from "@/contexts/DataContext";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CatalogSort, getFilterValueCounts, isPriceOnRequest, matchesFilterValue, sortCatalogProducts } from "@/lib/catalog";
import { useDocumentTitle } from "@/hooks/use-document-title";

const SORT_VALUES: CatalogSort[] = ["featured", "price-asc", "price-desc"];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { products, categories, loading, error } = useData();

  // URL is the source of truth for every filter, so views are shareable and
  // browser Back/Forward restores them.
  const updateParams = (changes: Record<string, string | null>, replace = false) => {
    const next = new URLSearchParams(searchParams);
    for (const [key, value] of Object.entries(changes)) {
      if (value === null || value === "") next.delete(key);
      else next.set(key, value);
    }
    setSearchParams(next, { replace });
  };

  const activeCategories = useMemo(() => categories.filter(category => category.is_active), [categories]);
  const categoryParam = searchParams.get("category") || "all";
  // While categories are still loading, trust the param; once loaded, an
  // unknown/inactive category falls back to "all" instead of showing 0 products.
  const categoryFilter =
    categoryParam === "all" || categories.length === 0 || activeCategories.some(category => category.id === categoryParam)
      ? categoryParam
      : "all";
  const colorFilter = searchParams.get("color") || "all";
  const usageFilter = searchParams.get("usage") || "all";
  const sortParam = searchParams.get("sort") as CatalogSort | null;
  const sortBy: CatalogSort = sortParam && SORT_VALUES.includes(sortParam) ? sortParam : "featured";
  const pricedOnly = ["1", "true"].includes(searchParams.get("pricedOnly") || "");
  const query = searchParams.get("q") || "";

  const setCategoryFilter = (value: string) => updateParams({ category: value === "all" ? null : value });
  const setColorFilter = (value: string) => updateParams({ color: value === "all" ? null : value });
  const setUsageFilter = (value: string) => updateParams({ usage: value === "all" ? null : value });
  const setSortBy = (value: CatalogSort) => updateParams({ sort: value === "featured" ? null : value });
  const setPricedOnly = (value: boolean) => updateParams({ pricedOnly: value ? "1" : null });
  // Replace (not push) while typing so Back does not step through every keystroke.
  const setQuery = (value: string) => updateParams({ q: value || null }, true);

  // Clean an invalid category out of the URL once categories have loaded.
  useEffect(() => {
    if (categories.length > 0 && categoryParam !== "all" && categoryFilter === "all") {
      updateParams({ category: null }, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories.length, categoryParam, categoryFilter]);

  const visibleProducts = useMemo(() => products.filter(
    product => !(product.name === "Ziarat White" && Number(product.price_per_sqft) === 250),
  ), [products]);

  const colors = useMemo(() => getFilterValueCounts(visibleProducts, "color"), [visibleProducts]);
  const usages = useMemo(() => getFilterValueCounts(visibleProducts, "usage"), [visibleProducts]);
  // Unknown color/usage values in a shared URL fall back to "all" once data loads.
  const effectiveColorFilter =
    colorFilter === "all" || visibleProducts.length === 0 || colors.some(({ value }) => value === colorFilter)
      ? colorFilter
      : "all";
  const effectiveUsageFilter =
    usageFilter === "all" || visibleProducts.length === 0 || usages.some(({ value }) => value === usageFilter)
      ? usageFilter
      : "all";
  const selectedCategory = categories.find(category => category.id === categoryFilter);
  const heading = selectedCategory?.name || "All Products";
  useDocumentTitle(`${heading} | BS Marble Karachi`, { description: `${heading} marble rates per sqft, pictures ke saath. Premium marble rate ke liye WhatsApp par rabta karein. Delivery across Pakistan.`, path: "/products" });

  const filtered = useMemo(() => {
    let result = visibleProducts;
    if (categoryFilter !== "all") result = result.filter(product => product.category_id === categoryFilter);
    if (effectiveColorFilter !== "all") result = result.filter(product => matchesFilterValue(product.color, effectiveColorFilter));
    if (effectiveUsageFilter !== "all") result = result.filter(product => matchesFilterValue(product.usage, effectiveUsageFilter));
    if (pricedOnly) result = result.filter(product => !isPriceOnRequest(product));
    if (query.trim()) {
      const categoryNameById = new Map(categories.map(category => [category.id, category.name]));
      const terms = query.trim().toLowerCase().split(/\s+/);
      result = result.filter(product => {
        const haystack = [
          product.name,
          product.description,
          product.color,
          product.origin,
          product.usage,
          product.finish,
          ...(product.thickness_options || []),
          product.category_id ? categoryNameById.get(product.category_id) : null,
        ].filter(Boolean).join(" ").toLowerCase();
        return terms.every(term => haystack.includes(term));
      });
    }
    return sortCatalogProducts(result, sortBy);
  }, [visibleProducts, categories, categoryFilter, effectiveColorFilter, effectiveUsageFilter, pricedOnly, sortBy, query]);

  const clearFilters = () => setSearchParams({}, { replace: false });

  const hasFilters = categoryFilter !== "all" || effectiveColorFilter !== "all" || effectiveUsageFilter !== "all" || pricedOnly || query;

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">{heading}</h1>
        <p className="mb-6 text-sm text-muted-foreground">Browse and filter our complete collection</p>
        {error && <p className="mb-4 text-sm text-destructive">{error}</p>}
        <div className="mb-6 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              value={query}
              onChange={event => setQuery(event.target.value)}
              placeholder="Search name, category, color, finish..."
              aria-label="Search marble"
              className="w-full rounded-lg border border-border bg-secondary py-2.5 pl-10 pr-4 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="grid grid-cols-2 items-center gap-2 sm:flex sm:flex-wrap">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger aria-label="Filter by category" className="h-11 w-full bg-card text-xs sm:w-[155px]"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories ({visibleProducts.length})</SelectItem>
                {categories.filter(category => category.is_active).map(category => {
                  const count = visibleProducts.filter(product => product.category_id === category.id).length;
                  return <SelectItem key={category.id} value={category.id}>{category.name} ({count})</SelectItem>;
                })}
              </SelectContent>
            </Select>
            <Select value={effectiveColorFilter} onValueChange={setColorFilter}>
              <SelectTrigger aria-label="Filter by color" className="h-11 w-full bg-card text-xs sm:w-[140px]"><SelectValue placeholder="Color" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Colors</SelectItem>
                {colors.map(({ value, count }) => <SelectItem key={value} value={value}>{value} ({count})</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={effectiveUsageFilter} onValueChange={setUsageFilter}>
              <SelectTrigger aria-label="Filter by usage" className="h-11 w-full bg-card text-xs sm:w-[140px]"><SelectValue placeholder="Usage" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Usage</SelectItem>
                {usages.map(({ value, count }) => <SelectItem key={value} value={value}>{value} ({count})</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={value => setSortBy(value as CatalogSort)}>
              <SelectTrigger aria-label="Sort products" className="h-11 w-full bg-card text-xs sm:w-[160px]"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured & priced first</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex h-11 w-full items-center gap-2 rounded-md border border-border bg-card px-3 sm:h-9 sm:w-auto">
              <Switch id="priced-only" checked={pricedOnly} onCheckedChange={setPricedOnly} aria-label="Show priced products only" />
              <label htmlFor="priced-only" className="cursor-pointer whitespace-nowrap text-xs text-foreground">Priced only</label>
            </div>
            {/* Hidden in the empty state, which has its own Clear Filters button. */}
            {hasFilters && (loading || filtered.length > 0) && <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1 text-xs text-muted-foreground"><X className="h-3 w-3" />Clear</Button>}
          </div>
        </div>
        {loading ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <Skeleton key={index} className="aspect-[4/3] rounded-lg" />)}
          </div>
        ) : (
          <>
            <p className="mb-4 text-xs text-muted-foreground" aria-live="polite">{filtered.length} {filtered.length === 1 ? "product" : "products"} found</p>
            {filtered.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
                {filtered.map((product, index) => <ProductCard key={product.id} product={product} priority={index < 8} />)}
              </div>
            ) : (
              <div className="py-16 text-center">
                <p className="text-muted-foreground">No products found.</p>
                <Button variant="outline" onClick={clearFilters} className="mt-3">Clear Filters</Button>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Products;
