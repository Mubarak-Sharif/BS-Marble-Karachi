import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import { useCart } from "@/contexts/CartContext";
import { useData } from "@/contexts/DataContext";
import { useAuth } from "@/contexts/AuthContext";
import { BUSINESS_WHATSAPP_NUMBER, getFeaturedProducts } from "@/lib/product-presentation";
import { useDocumentTitle } from "@/hooks/use-document-title";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useCart();
  const { products, settings } = useData();
  const { isAuthenticated } = useAuth();
  useDocumentTitle("Your Cart | BS Marble Karachi");

  const items = cart.map(cartItem => {
    const product = products.find(item => item.id === cartItem.productId);
    return product ? { ...cartItem, product } : null;
  }).filter(item => item !== null && Number(item.product.price_per_sqft) > 0) as { productId: string; quantity: number; product: typeof products[0] }[];

  const subtotal = items.reduce((sum, item) => sum + Number(item.product.price_per_sqft) * item.quantity, 0);
  const whatsapp = settings?.whatsapp_number || BUSINESS_WHATSAPP_NUMBER;

  if (items.length === 0) return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <ShoppingCart className="mb-4 h-16 w-16 text-muted-foreground" />
        <h1 className="mb-2 font-heading text-2xl font-bold text-foreground">Your Cart is Empty</h1>
        <p className="mb-6 text-sm text-muted-foreground">Explore our collection and add priced marble by required sqft.</p>
        <Link to="/products"><Button className="gold-gradient text-primary-foreground">Browse Marble</Button></Link>
        <p className="mt-6 max-w-sm text-xs leading-relaxed text-muted-foreground">Delivery is available across Pakistan. Charges and timing are confirmed by city and quantity. <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Get WhatsApp help</a>.</p>
      </main>
      <section aria-label="Featured priced marble" className="container mx-auto px-4 pb-10">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="font-heading text-2xl font-semibold">Start with a featured marble</h2><Link to="/calculator" className="inline-flex min-h-11 items-center text-sm text-primary">Estimate with the calculator →</Link></div>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3">{getFeaturedProducts(products.filter(p => Number(p.price_per_sqft) > 0)).map(p => <ProductCard key={p.id} product={p} />)}</div>
      </section>
      <Footer />
      <BottomNav />
    </div>
  );

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="container mx-auto px-4 py-6">
        <h1 className="mb-6 font-heading text-3xl font-bold text-foreground">Your Cart</h1>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-3 lg:col-span-2">
            {items.map(item => {
              const imgSrc = item.product.primary_image_url || item.product.gallery_image_urls?.[0] || "/placeholder.svg";
              const price = Number(item.product.price_per_sqft);
              return (
                <div key={item.productId} className="flex gap-4 rounded-lg border border-border bg-card p-4">
                  <img src={imgSrc} alt={item.product.name} loading="lazy" decoding="async" className="h-20 w-20 rounded-md bg-secondary object-cover" />
                  <div className="min-w-0 flex-1">
                    <h2 className="truncate font-heading text-lg font-semibold text-foreground">{item.product.name}</h2>
                    <p className="text-sm text-primary">Rs. {price.toLocaleString()}/sqft</p>
                    <div className="mt-2 flex items-center gap-2">
                      <button type="button" aria-label={`Decrease ${item.product.name} quantity`} onClick={() => updateQuantity(item.productId, item.quantity - 5)} className="flex h-11 w-11 items-center justify-center rounded bg-secondary text-foreground"><Minus className="h-3 w-3" /></button>
                      <input type="number" aria-label={`${item.product.name} quantity in sqft`} value={item.quantity} onChange={event => updateQuantity(item.productId, Number(event.target.value))} min={1}
                        className="w-16 rounded border border-border bg-secondary px-2 py-1 text-center text-sm text-foreground outline-none" />
                      <button type="button" aria-label={`Increase ${item.product.name} quantity`} onClick={() => updateQuantity(item.productId, item.quantity + 5)} className="flex h-11 w-11 items-center justify-center rounded bg-secondary text-foreground"><Plus className="h-3 w-3" /></button>
                      <span className="text-xs text-muted-foreground">sqft</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end justify-between">
                    <p className="font-semibold text-foreground">Rs. {(price * item.quantity).toLocaleString()}</p>
                    <button type="button" aria-label={`Remove ${item.product.name} from cart`} onClick={() => removeFromCart(item.productId)} className="flex h-11 w-11 items-center justify-center text-destructive hover:text-destructive/80"><Trash2 className="h-4 w-4" /></button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="sticky top-20 h-fit space-y-4 rounded-lg border border-border bg-card p-6">
            <h2 className="font-heading text-xl font-semibold text-foreground">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span className="text-foreground">Rs. {subtotal.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Delivery</span><span className="text-xs text-primary">To be confirmed</span></div>
            </div>
            <div className="flex justify-between border-t border-border pt-3 font-bold"><span>Total</span><span className="text-primary">Rs. {subtotal.toLocaleString()}</span></div>
            <p className="text-[11px] text-muted-foreground">{settings?.delivery_info}</p>
            <div className="space-y-2">
              {isAuthenticated ? (
                <Link to="/checkout"><Button className="w-full gold-gradient text-primary-foreground">Proceed to Checkout</Button></Link>
              ) : (
                <Link to="/login" state={{ from: "/checkout", message: "Please login to checkout" }}><Button className="w-full gold-gradient text-primary-foreground">Login to Checkout</Button></Link>
              )}
              <Link to="/products"><Button variant="outline" className="w-full border-border">Continue Shopping</Button></Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Cart;
