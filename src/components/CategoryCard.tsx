import { Link } from "react-router-dom";
import { DbCategory } from "@/lib/supabase-api";
import FallbackImage from "@/components/FallbackImage";
import { categoryImageMap } from "@/assets/marbles";

const categoryDescriptions: Record<string, string> = {
  "Pakistani Marble": "Pakistani marble varieties for flooring, stairs and interiors.",
  "Granite": "Durable granite for flooring, stairs and kitchen countertops.",
  "Onyx": "Translucent onyx for feature walls and decorative interiors.",
  "Travertine": "Natural travertine with warm tones for floors and walls.",
  "Premium Marble": "Premium marble varieties with rates confirmed on WhatsApp.",
  "Ziarat Marble": "Ziarat White and Ziarat Grey marble varieties.",
  "Royal Marble": "Royal Fancy and Chapar Royal marble varieties.",
  "Tavera Marble": "Light, medium and classic Tavera marble varieties.",
  "Verona Marble": "Verona marble varieties in a range of natural shades.",
  "Fancy Marble": "Decorative fancy marble varieties for interior projects.",
};

interface CategoryCardProps {
  category: DbCategory;
  /** Visible product count for this category. Omit to hide the count/rate line. */
  productCount?: number;
  /** Lowest priced rate in the category, or null when every product is rate-on-request. */
  startingPrice?: number | null;
}

const CategoryCard = ({ category, productCount, startingPrice }: CategoryCardProps) => {
  const imageSrc = categoryImageMap[category.name] || category.image_url;
  const rateLabel =
    productCount === undefined || productCount === 0
      ? null
      : startingPrice != null && Number.isFinite(startingPrice) && startingPrice > 0
        ? `Rs ${startingPrice.toLocaleString()}/sqft se shuru`
        : "Rate WhatsApp par";

  return (
    <Link to={`/products?category=${category.id}`} className="group block h-full">
      <div className="relative aspect-[4/5] sm:aspect-square rounded-xl overflow-hidden border border-border stone-loading hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5">
        {imageSrc ? (
          <FallbackImage
            src={imageSrc}
            alt={category.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full bg-secondary flex items-center justify-center">
            <span className="text-3xl font-heading font-bold text-muted-foreground">{category.name[0]}</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-4 left-3 right-3">
          <h3 className="font-heading text-lg md:text-xl font-bold text-foreground drop-shadow-sm">{category.name}</h3>
          <p className="text-xs text-muted-foreground leading-snug mt-0.5">{categoryDescriptions[category.name] || category.description}</p>
          {productCount !== undefined && (
            <p className="text-xs font-medium text-primary leading-snug mt-1">
              {productCount} {productCount === 1 ? "product" : "products"}
              {rateLabel ? ` · ${rateLabel}` : ""}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;
