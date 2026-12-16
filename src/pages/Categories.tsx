import { useMemo } from "react";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import { useData } from "@/contexts/DataContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useDocumentTitle } from "@/hooks/use-document-title";

const Categories = () => {
  const { categories, products, loading, error } = useData();
  const active = categories.filter(category => category.is_active);
  useDocumentTitle("Marble Categories | BS Marble Karachi", { description: "Pakistani marble, granite, onyx, travertine, Verona, Ziarat and premium marble categories with rates per sqft, delivered across Pakistan.", path: "/categories" });

  // Same visibility guard as Products/Calculator: the old hidden Ziarat White
  // Rs 250 row must not affect counts or the starting rate.
  const categoryStats = useMemo(() => {
    const stats = new Map<string, { count: number; startingPrice: number | null }>();
    for (const product of products) {
      if (product.name === "Ziarat White" && Number(product.price_per_sqft) === 250) continue;
      if (!product.category_id) continue;
      const entry = stats.get(product.category_id) ?? { count: 0, startingPrice: null };
      entry.count += 1;
      const price = Number(product.price_per_sqft);
      if (price > 0 && (entry.startingPrice === null || price < entry.startingPrice)) {
        entry.startingPrice = price;
      }
      stats.set(product.category_id, entry);
    }
    return stats;
  }, [products]);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">Marble Categories</h1>
        <p className="mb-6 text-sm text-muted-foreground">Browse our premium marble collection by category</p>
        {error && <p role="alert" className="mb-4 text-sm text-destructive">{error}</p>}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <Skeleton key={index} className="aspect-square rounded-lg" />)}
          </div>
        ) : active.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {active.map(category => {
              const stats = categoryStats.get(category.id);
              return (
                <CategoryCard
                  key={category.id}
                  category={category}
                  productCount={stats?.count ?? 0}
                  startingPrice={stats?.startingPrice ?? null}
                />
              );
            })}
          </div>
        ) : (
          !error && <p className="py-16 text-center text-sm text-muted-foreground">No categories available right now.</p>
        )}
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Categories;
