import { useMemo, useState } from "react";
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

const Products = () => {
  const [searchParams] = useSearchParams();
  const { products, categories, loading, error } = useData();
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get("category") || "all");
  const [colorFilter, setColorFilter] = useState("all");
  const [usageFilter, setUsageFilter] = useState("all");
  const [sortBy, setSortBy] = useState<CatalogSort>("featured");
  const [pricedOnly, setPricedOnly] = useState(false);
  const [query, setQuery] = useState(searchParams.get("q") || "");

  const visibleProducts = useMemo(() => products.filter(
    product => !(product.name === "Ziarat White" && Number(product.price_per_sqft) === 250),
  ), [products]);

  const colors = useMemo(() => getFilterValueCounts(visibleProducts, "color"), [visibleProducts]);
  const usages = useMemo(() => getFilterValueCounts(visibleProducts, "usage"), [visibleProducts]);
  const selectedCategory = categories.find(category => category.id === categoryFilter);
  const heading = selectedCategory?.name || "All Products";
  useDocumentTitle(`${heading} | BS Marble Karachi`);

  const filtered = useMemo(() => {
    let result = visibleProducts;
    if (categoryFilter !== "all") result = result.filter(product => product.category_id === categoryFilter);
    if (colorFilter !== "all") result = result.filter(product => matchesFilterValue(product.color, colorFilter));
    if (usageFilter !== "all") result = result.filter(product => matchesFilterValue(product.usage, usageFilter));
    if (pricedOnly) result = result.filter(product => !isPriceOnRequest(product));
    if (query.trim()) {
      const search = query.trim().toLowerCase();
      result = result.filter(product =>
        product.name.toLowerCase().includes(search) ||
        product.color?.toLowerCase().includes(search) ||
        product.origin?.toLowerCase().includes(search) ||
        product.usage?.toLowerCase().includes(search),
      );
    }
    return sortCatalogProducts(result, sortBy);
  }, [visibleProducts, categoryFilter, colorFilter, usageFilter, pricedOnly, sortBy, query]);

  const clearFilters = () => {
    setCategoryFilter("all");
    setColorFilter("all");
    setUsageFilter("all");
    setSortBy("featured");
    setPricedOnly(false);
    setQuery("");
  };

  const hasFilters = categoryFilter !== "all" || colorFilter !== "all" || usageFilter !== "all" || pricedOnly || query;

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
              placeholder="Search marble..."
              aria-label="Search marble"
              className="w-full rounded-lg border border-border bg-secondary py-2.5 pl-10 pr-4 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger aria-label="Filter by category" className="h-9 w-[155px] bg-card text-xs"><SelectValue placeholder="Category" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories ({visibleProducts.length})</SelectItem>
                {categories.filter(category => category.is_active).map(category => {
                  const count = visibleProducts.filter(product => product.category_id === category.id).length;
                  return <SelectItem key={category.id} value={category.id}>{category.name} ({count})</SelectItem>;
                })}
              </SelectContent>
            </Select>
            <Select value={colorFilter} onValueChange={setColorFilter}>
              <SelectTrigger aria-label="Filter by color" className="h-9 w-[140px] bg-card text-xs"><SelectValue placeholder="Color" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Colors</SelectItem>
                {colors.map(({ value, count }) => <SelectItem key={value} value={value}>{value} ({count})</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={usageFilter} onValueChange={setUsageFilter}>
              <SelectTrigger aria-label="Filter by usage" className="h-9 w-[140px] bg-card text-xs"><SelectValue placeholder="Usage" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Usage</SelectItem>
                {usages.map(({ value, count }) => <SelectItem key={value} value={value}>{value} ({count})</SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={sortBy} onValueChange={value => setSortBy(value as CatalogSort)}>
              <SelectTrigger aria-label="Sort products" className="h-9 w-[160px] bg-card text-xs"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured & priced first</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3">
              <Switch id="priced-only" checked={pricedOnly} onCheckedChange={setPricedOnly} aria-label="Show priced products only" />
              <label htmlFor="priced-only" className="cursor-pointer whitespace-nowrap text-xs text-foreground">Priced only</label>
            </div>
            {hasFilters && <Button variant="ghost" size="sm" onClick={clearFilters} className="gap-1 text-xs text-muted-foreground"><X className="h-3 w-3" />Clear</Button>}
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
                {filtered.map(product => <ProductCard key={product.id} product={product} />)}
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
