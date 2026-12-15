# Project rules
- Keep product WhatsApp URLs and the homepage featured cap in `src/lib/product-presentation.ts` with focused tests, so product messages remain URL-encoded and the homepage selection stays bounded.
- Keep payment account instructions scoped to Checkout; copy buttons must be non-submit buttons so copying never places an order.

- Use MobileContactBar for Home and product detail mobile contact actions; reserve space with with-contact-bar and align above safe-area-aware BottomNav so actions cannot obscure content.
- Use PremiumEnquiry for required premium area/city input and keep WhatsApp message formatting in product-presentation so enquiry validation and encoding stay consistent.
