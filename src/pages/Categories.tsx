import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import CategoryCard from "@/components/CategoryCard";
import { useData } from "@/contexts/DataContext";
import { Skeleton } from "@/components/ui/skeleton";
import { useDocumentTitle } from "@/hooks/use-document-title";

const Categories = () => {
  const { categories, loading, error } = useData();
  const active = categories.filter(category => category.is_active);
  useDocumentTitle("Marble Categories | BS Marble Karachi");

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="mb-2 font-heading text-3xl font-bold text-foreground">Marble Categories</h1>
        <p className="mb-6 text-sm text-muted-foreground">Browse our premium marble collection by category</p>
        {error && <p className="mb-4 text-sm text-destructive">{error}</p>}
        {loading ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => <Skeleton key={index} className="aspect-square rounded-lg" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
            {active.map(category => <CategoryCard key={category.id} category={category} />)}
          </div>
        )}
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Categories;
