import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import TopBar from "@/components/TopBar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import { useData } from "@/contexts/DataContext";
import { Calculator as CalcIcon, MessageCircle } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { calculateMarbleEstimate } from "@/lib/calculator";
import { getWhatsAppEstimateUrl } from "@/lib/product-presentation";
import { useDocumentTitle } from "@/hooks/use-document-title";
import { MAX_QUANTITY_SQFT } from "@/lib/quantity";

const formatNumber = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 2 });

const Calculator = () => {
  const { products } = useData();
  const [searchParams] = useSearchParams();
  const requestedProductId = searchParams.get("product");

  const visibleProducts = products.filter(product => product.name.toLowerCase() !== "ziarat white" || Number(product.price_per_sqft) !== 250);
  const sortedProducts = [...visibleProducts].sort((a, b) => {
    const pa = Number(a.price_per_sqft), pb = Number(b.price_per_sqft);
    if (pa > 0 && pb <= 0) return -1;
    if (pa <= 0 && pb > 0) return 1;
    if (pa > 0 && pb > 0) return pa - pb;
    return a.name.localeCompare(b.name);
  });

  const [length, setLength] = useState("");
  const [lengthInches, setLengthInches] = useState("");
  const [width, setWidth] = useState("");
  const [widthInches, setWidthInches] = useState("");
  const [productSearch, setProductSearch] = useState("");
  const [rooms, setRooms] = useState("1");
  const [wastage, setWastage] = useState("10");
  const [productId, setProductId] = useState(requestedProductId || "none");

  useDocumentTitle("Marble Calculator | BS Marble Karachi", { description: "Free marble area calculator: room size feet aur inches mein dalen, wastage ke saath total sqft aur estimated cost nikaalen.", path: "/calculator" });

  const preselectApplied = useRef(false);
  useEffect(() => {
    if (!requestedProductId || products.length === 0 || preselectApplied.current) return;
    preselectApplied.current = true;
    const visible = products.filter(product => product.name.toLowerCase() !== "ziarat white" || Number(product.price_per_sqft) !== 250);
    setProductId(visible.some(product => product.id === requestedProductId) ? requestedProductId : "none");
  }, [requestedProductId, products]);

  const selectedProduct = visibleProducts.find(product => product.id === productId);
  const lengthInchesNumber = lengthInches.trim() === "" ? 0 : Number(lengthInches);
  const widthInchesNumber = widthInches.trim() === "" ? 0 : Number(widthInches);
  const inchesInvalid =
    !Number.isFinite(lengthInchesNumber) || lengthInchesNumber < 0 || lengthInchesNumber >= 12 ||
    !Number.isFinite(widthInchesNumber) || widthInchesNumber < 0 || widthInchesNumber >= 12;
  const totalLengthFt = (Number(length) || 0) + (inchesInvalid ? 0 : lengthInchesNumber / 12);
  const totalWidthFt = (Number(width) || 0) + (inchesInvalid ? 0 : widthInchesNumber / 12);
  const dimensionsInvalid = totalLengthFt <= 0 || totalWidthFt <= 0;
  const wastageNumber = Number(wastage);
  const wastageInvalid = wastage.trim() === "" || !Number.isFinite(wastageNumber) || wastageNumber < 0 || wastageNumber > 100;
  const searchableProducts = sortedProducts.filter(product =>
    product.name.toLowerCase().includes(productSearch.trim().toLowerCase()),
  );
  const dropdownProducts = selectedProduct && !searchableProducts.some(product => product.id === selectedProduct.id)
    ? [selectedProduct, ...searchableProducts]
    : searchableProducts;
  const roomsNumber = Number(rooms);
  const roomsInvalid = rooms.trim() === "" || !Number.isInteger(roomsNumber) || roomsNumber < 1 || roomsNumber > 1000;

  const estimate = calculateMarbleEstimate({
    length: totalLengthFt,
    width: totalWidthFt,
    rooms,
    wastagePercent: wastage,
    pricePerSqft: selectedProduct?.price_per_sqft || 0,
  });
  const canSend = Boolean(selectedProduct && estimate.baseArea > 0 && !roomsInvalid && !inchesInvalid && !wastageInvalid);
  const estimateUrl = selectedProduct ? getWhatsAppEstimateUrl({
    productName: selectedProduct.name,
    length: totalLengthFt,
    width: totalWidthFt,
    rooms: estimate.rooms,
    baseArea: estimate.baseArea,
    wastagePercent: estimate.wastagePercent,
    wastageArea: estimate.wastageArea,
    totalArea: estimate.totalArea,
    rate: estimate.rate,
    materialCost: estimate.materialCost,
  }) : "";

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-0">
      <TopBar />
      <main className="container mx-auto max-w-md px-4 py-6">
        <div className="mb-6 flex items-center gap-2">
          <CalcIcon className="h-6 w-6 text-primary" />
          <h1 className="font-heading text-3xl font-bold text-foreground">Marble Calculator</h1>
        </div>

        <div className="space-y-4 rounded-lg border border-border bg-card p-4 sm:p-6">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="calculator-length" className="text-sm text-muted-foreground">Length (ft + in)</label>
              <div className="mt-1 flex gap-2">
                <div className="relative min-w-0 flex-1">
                  <input id="calculator-length" type="number" inputMode="decimal" value={length} onChange={event => setLength(event.target.value)} min={0} placeholder="12" aria-label="Length in feet"
                    className="w-full min-w-0 rounded-lg border border-border bg-secondary py-2.5 pl-3 pr-9 text-sm text-foreground outline-none [appearance:textfield] focus:ring-2 focus:ring-primary/30 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-foreground/70">ft</span>
                </div>
                <div className="relative w-[4.5rem] shrink-0 sm:w-20">
                  <input id="calculator-length-inches" type="number" inputMode="decimal" value={lengthInches} onChange={event => setLengthInches(event.target.value)} min={0} max={11} placeholder="0" aria-label="Extra length in inches, optional"
                    className="w-full rounded-lg border border-border bg-secondary py-2.5 pl-2.5 pr-8 text-sm text-foreground outline-none [appearance:textfield] focus:ring-2 focus:ring-primary/30 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-foreground/70">in</span>
                </div>
              </div>
            </div>
            <div>
              <label htmlFor="calculator-width" className="text-sm text-muted-foreground">Width (ft + in)</label>
              <div className="mt-1 flex gap-2">
                <div className="relative min-w-0 flex-1">
                  <input id="calculator-width" type="number" inputMode="decimal" value={width} onChange={event => setWidth(event.target.value)} min={0} placeholder="10" aria-label="Width in feet"
                    className="w-full min-w-0 rounded-lg border border-border bg-secondary py-2.5 pl-3 pr-9 text-sm text-foreground outline-none [appearance:textfield] focus:ring-2 focus:ring-primary/30 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-foreground/70">ft</span>
                </div>
                <div className="relative w-[4.5rem] shrink-0 sm:w-20">
                  <input id="calculator-width-inches" type="number" inputMode="decimal" value={widthInches} onChange={event => setWidthInches(event.target.value)} min={0} max={11} placeholder="0" aria-label="Extra width in inches, optional"
                    className="w-full rounded-lg border border-border bg-secondary py-2.5 pl-2.5 pr-8 text-sm text-foreground outline-none [appearance:textfield] focus:ring-2 focus:ring-primary/30 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none" />
                  <span aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-semibold text-foreground/70">in</span>
                </div>
              </div>
            </div>
          </div>

          <p className="-mt-2 text-xs text-muted-foreground">Inches optional hain, maslan 12 ft 6 in. Sirf feet bhi likh sakte hain.</p>
          {inchesInvalid && <p role="alert" className="-mt-2 text-xs text-destructive">Inches 0 se 11 ke darmiyan likhein. 12 inches matlab 1 extra foot.</p>}
          {dimensionsInvalid && (length || width || lengthInches || widthInches) && !inchesInvalid && (
            <p role="alert" className="-mt-2 text-xs text-destructive">Length aur width dono zero se zyada likhein.</p>
          )}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="calculator-rooms" className="text-sm text-muted-foreground">Number of Rooms</label>
              <input id="calculator-rooms" type="number" inputMode="numeric" value={rooms} onChange={event => setRooms(event.target.value)} min={1} step={1} placeholder="1"
                aria-invalid={roomsInvalid} aria-describedby={roomsInvalid ? "calculator-rooms-error" : undefined}
                className="mt-1 w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
              {roomsInvalid && (
                <p id="calculator-rooms-error" role="alert" className="mt-1 text-xs text-destructive">Rooms poora number likhein, maslan 1, 2 ya 3. Zyada se zyada 1000 rooms.</p>
              )}
            </div>
            <div>
              <label htmlFor="calculator-wastage" className="text-sm text-muted-foreground">Wastage (%)</label>
              <input id="calculator-wastage" type="number" inputMode="decimal" value={wastage} onChange={event => setWastage(event.target.value)} min={0} max={100}
                aria-invalid={wastageInvalid} aria-describedby={wastageInvalid ? "calculator-wastage-error" : undefined}
                className="mt-1 w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
              {wastageInvalid && <p id="calculator-wastage-error" role="alert" className="mt-1 text-xs text-destructive">Wastage 0 se 100 ke darmiyan likhein.</p>}
            </div>
          </div>

          <div>
            <label htmlFor="calculator-product" className="text-sm text-muted-foreground">Select Marble</label>
            <input id="calculator-product-search" type="search" value={productSearch} onChange={event => setProductSearch(event.target.value)}
              placeholder="Marble ka naam search karein..." aria-label="Search marble by name"
              className="mt-1 w-full rounded-lg border border-border bg-secondary px-3 py-2.5 text-sm text-foreground outline-none focus:ring-2 focus:ring-primary/30" />
            <Select value={productId} onValueChange={setProductId}>
              <SelectTrigger id="calculator-product" aria-label="Select marble for estimate" className="mt-1 bg-secondary"><SelectValue placeholder="Choose marble" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Choose a marble</SelectItem>
                {dropdownProducts.map(product => (
                  <SelectItem key={product.id} value={product.id}>
                    {product.name} — {Number(product.price_per_sqft) > 0 ? `Rs. ${Number(product.price_per_sqft).toLocaleString()}/sqft` : "Rate ke liye rabta karein"}
                  </SelectItem>
                ))}
                {dropdownProducts.length === 0 && <p className="px-2 py-3 text-sm text-muted-foreground">Is naam ka marble nahi mila.</p>}
              </SelectContent>
            </Select>
          </div>

          <section aria-label="Material estimate" aria-live="polite" className="space-y-3 rounded-lg bg-secondary p-4">
            <div className="flex items-center justify-between gap-3"><span className="text-muted-foreground">Base area</span><span className="font-medium text-foreground">{formatNumber(estimate.baseArea)} sqft</span></div>
            <div className="flex items-center justify-between gap-3"><span className="text-muted-foreground">Wastage ({formatNumber(estimate.wastagePercent)}%)</span><span className="font-medium text-foreground">{formatNumber(estimate.wastageArea)} sqft</span></div>
            <div className="flex items-center justify-between gap-3 border-t border-border pt-3"><span className="text-muted-foreground">Total required area</span><span className="text-lg font-bold text-foreground">{formatNumber(estimate.totalArea)} sqft</span></div>
            {selectedProduct && (
              <div className="flex items-center justify-between gap-3 border-t border-border pt-3"><span className="text-muted-foreground">Rate</span><span className="text-right text-foreground">{estimate.rate === null ? "Rate ke liye rabta karein" : `Rs. ${formatNumber(estimate.rate)}/sqft`}</span></div>
            )}
            <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
              <span className="font-semibold text-foreground">Estimated material cost</span>
              <span className="text-right font-bold text-primary">
                {estimate.materialCost !== null ? `Rs. ${formatNumber(estimate.materialCost)}` : selectedProduct ? "Confirm on WhatsApp" : "Select a marble"}
              </span>
            </div>
          </section>

          {canSend ? (
            <Button asChild className="w-full gap-2 gold-gradient text-primary-foreground">
              <a href={estimateUrl} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" />{estimate.rate === null ? "Request estimate on WhatsApp" : "Send estimate on WhatsApp"}</a>
            </Button>
          ) : (
            <Button disabled className="w-full gap-2"><MessageCircle className="h-4 w-4" />Send estimate on WhatsApp</Button>
          )}

          {estimate.totalArea > MAX_QUANTITY_SQFT && <p role="alert" className="text-center text-xs text-destructive">Ye area {MAX_QUANTITY_SQFT.toLocaleString()} sqft se zyada hai. Bulk order ke liye WhatsApp par rabta karein.</p>}
          <p className="text-center text-[11px] leading-relaxed text-muted-foreground">This is a material estimate only. Delivery extra hai, final rate aur delivery WhatsApp par confirm hogi.</p>
        </div>
      </main>
      <Footer />
      <BottomNav />
    </div>
  );
};

export default Calculator;
