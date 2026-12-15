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
    <Link
      to={`/products?category=${category.id}`}
      className="group block h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
        <div className="relative aspect-[4/3] overflow-hidden bg-secondary stone-loading">
          {imageSrc ? (
            <FallbackImage
              src={imageSrc}
              alt={`${category.name} marble texture`}
              className="h-full w-full [&_img]:transition-transform [&_img]:duration-700 group-hover:[&_img]:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-secondary">
              <span className="font-heading text-3xl font-bold text-muted-foreground">{category.name[0]}</span>
            </div>
          )}
        </div>
        <div className="flex flex-1 flex-col bg-card p-3 sm:p-3.5">
          <h3 className="line-clamp-2 min-h-[2.5rem] font-heading text-base font-semibold leading-tight text-foreground transition-colors group-hover:text-primary sm:min-h-[2.75rem] sm:text-lg">
            {category.name}
          </h3>
          <p className="mt-1 hidden text-xs leading-snug text-muted-foreground sm:line-clamp-2">
            {categoryDescriptions[category.name] || category.description}
          </p>
          {productCount !== undefined && (
            <p className="mt-1.5 text-[11px] font-medium leading-snug text-primary sm:text-xs">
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
