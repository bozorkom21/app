# DROPS mobile web prototype

## Step 01 — Splash screen

Source: design/splashscreen.svg (393 × 852).
Original artwork: background #1B1B1B, brand accent #169953, exact logo paths extracted from the original SVG. The OS status bar and home indicator are intentionally excluded from the web UI.

Route: / (temporary standalone splash preview until onboarding is implemented).
Static server component; no application client component, timers, remote fonts, additional dependencies or runtime design-file fetch. The logo is inline SVG. Safe-area-aware layout and dynamic viewport height. No automatic navigation until the next screen exists.

Acceptance: compare against source on 393 × 852 and test 320, 375, 430, tablet/desktop widths; verify center alignment, no horizontal overflow, zoom support, contrast, and no network request for the logo. Run npm ci, npm run lint, npm run build. Measure Lighthouse and actual field metrics before claiming performance compliance.

## Screen sequence

1. splashscreen.svg
2. onboarding.svg
3. login.svg, login-1.svg through login-5.svg
4. home.svg
5. explore.svg
6. store.svg, store-1.svg
7. product.svg
8. add-cart.svg
9. wishlist.svg, wishlist-2.svg, wishlist-drag.svg, wishlist-folder-1.svg
10. cart.svg, cart-2.svg
11. checkout.svg
12. add-review.svg
13. message.svg
14. profile.svg

Design originals remain immutable. wishlist-2.svg and wishlist-drag.svg currently have identical Git blob SHAs. Verify their intended behavior rather than inventing a difference.
