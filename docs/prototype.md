# DROPS mobile web prototype

## Step 01 — Splash screen

Source: design/splashscreen.svg (393 × 852).
Original artwork: background #1B1B1B, brand accent #169953, exact logo paths extracted from the original SVG. The OS status bar and home indicator are intentionally excluded from the web UI.

Route: /splash (standalone visual preview). The entry route / redirects directly to /onboarding without artificial splash delay.
Static server component; no application client component, timers, remote fonts, additional dependencies or runtime design-file fetch. The logo is inline SVG. Safe-area-aware layout and dynamic viewport height. No artificial timer; the preview stays available at /splash.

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

## Step 02 — Onboarding

Source: design/onboarding.svg (393 × 852), original kept unchanged. One static screen, not a carousel. Eleven square product tiles (128px, 12px radius, 8px gap) reuse six original PNGs. Original pattern transforms preserve their crop and scale. The source SVG is not sent to the client.

Run npm run dev or npm run build: npm lifecycle runs scripts/prepare-onboarding.mjs using Sharp, already supplied by the locked Next.js optional dependency, to generate eighteen local WebP assets (128/256/384). No new package or runtime asset generation. If using the Next CLI directly, run npm run assets:onboarding first. Generated outputs are intentionally ignored by Git.

Route /onboarding is a static Server Component; / redirects immediately to it. /splash remains an independent preview. No forced timer. Original system status/home indicators are excluded. System font is an approximation of outlined Figma text. Legal text uses a darker orange for contrast; legal URLs are not available, so the highlighted text is not linked. Both authentication buttons are visibly rendered but natively disabled until Step 03 supplies destinations. No other screens added.

Acceptance: CI lint/build, verify all 18 generated images, responsive 320–430px, short and tall viewports, safe areas, keyboard/zoom, actual screenshot comparison and Lighthouse. Build validation does not imply visual or field performance acceptance.
