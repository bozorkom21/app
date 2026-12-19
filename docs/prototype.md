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

Route /onboarding is a static Server Component; / redirects immediately to it. /splash remains an independent preview. No forced timer. Original system status/home indicators are excluded. System font is an approximation of outlined Figma text. Legal text uses a darker orange for contrast; legal URLs are not available, so the highlighted text is not linked. Both authentication links now open the corresponding Step 03 prototype routes. No other screens added.

Acceptance: CI lint/build, verify all 18 generated images, responsive 320–430px, short and tall viewports, safe areas, keyboard/zoom, actual screenshot comparison and Lighthouse. Build validation does not imply visual or field performance acceptance.

## Step 03 — Authentication flow

Sources: design/login.svg, login-1.svg through login-5.svg (393 × 852). All six source files preserved. Routes /auth (sign up), /auth/sign-in (clearly labeled derived sign-in variant; no original sign-in design), /auth/preview/signup, /auth/preview/country, /auth/preview/country-selected, /auth/preview/phone-error, /auth/preview/password-error, /auth/preview/complete allow direct inspection. Both onboarding links connected.

Original sequence: registration with full name and phone; country picker bottom sheet (empty/Argentina selected); phone-only invalid-length state; password minimum-eight-character error; completion. Country picker uses native dialog, radio controls, keyboard/escape and focus return. The live registration retains name until password step; the phone-only design is also directly previewable. Original Google/Facebook/Apple marks extracted as vector paths; flags use platform emoji. Original country list supplemented with US and Uzbekistan; phone limits are prototype heuristics, not comprehensive national-number validation. Country sheet helper text is original design copy, not a claim that OTP is sent. No OTP design was supplied.

One auth Client Component for local interactions, no new dependencies, network requests, storage, auth endpoints, OAuth, sessions, OTP or credential submission. Password and details cleared on demo completion. The completion design is explicitly labeled as a preview; shopping is disabled until later implementation. Social buttons and sign-in report unavailable integrations. Sample-data notices intentionally added. System font, native emoji and accessible contrast adjustments may differ visually from outlined source. Original OS status and home indicator excluded.

Step 02 CI run 50443051822 passed. Step 03 requires lint/build, screenshot comparisons and interaction testing before visual/performance acceptance.

## Step 04 — Home

Source: design/home.svg (393 × 1103). Original untouched. Reconstructed exact visible copy: location, six brand labels (original spelling Convers), Year-End Sale, Up To 90%, Shop Now, New Arrival, See All, four product names and prices and five bottom tabs. Sample address, cart badge 9 and prices are illustrative; header marks Demo. No actual location lookup, purchase or account creation. Start shopping from completion now links to /home in demo mode.

13 embedded PNG assets extracted via original pattern transforms into 39 responsive WebP variants at build/dev time. The promotional shoes remain separate rotated transparent images, and the rings, text and CTA use HTML/CSS. Product cards and tab navigation are reusable; original icon paths are extracted individually. No full-screen SVG in UI. One HomeCatalog client boundary for local query filtering, brand selection, favorites and reset. Favorites reset on reload. Product detail, cart, notification and non-Home tabs are not implemented. See All resets filters and Shop Now scrolls to the product grid. No new dependencies. System font, darker text accents for contrast, larger favorite hit targets, sticky navigation and omission of simulated OS chrome are intentional adaptations.

CI Step 03 (50443448298) failed at Turbopack: dynamicParams incompatible with cacheComponents; removed that export while retaining static params and notFound guard. Removed unused setPhoneOnly. Existing ESLint peer dependency warnings from upstream lockfile not changed. Step 02 generated 18 WebP variants totaling 61074 bytes, confirmed in Step 03 logs. Step 04 needs CI, screenshot QA and measured budgets. No claim of pixel-perfect or measured runtime performance.

## Step 05 — Explore

Source: design/explore.svg (393 × 1325), untouched. 10 brands, 3 horizontal product sections, 9 card instances, 19 pattern references and 15 PNG payloads. New Arrival, Flash sale (static original sample 01 : 32 : 40), Recommendations. Flash sale repeats the Vans card in the source; preserve both instances with unique React keys and one product ID. Adidas title ends in an ellipsis in the original; do not invent missing text. Prices and timer are mock design content, no live sale or recommendations engine.

Reuse six Home brand assets and three Home product crops; compare PNG payloads and exact transforms during asset generation. Six new crops (four brand logos, two product images) produce 18 local responsive WebP variants. Shared ProductCard, ShopImage, ShopIcon and BottomNav; ShopImage accepts asset group, ProductCard accepts responsive sizes. Reuse Home CSS, add route-specific Explore layout. Next Link connects Home and Explore; other tabs remain disabled. One catalog client boundary; local search, brand filtering, See All expands current row, keyboard-focusable native scrolling and empty state. Demo favorite IDs shared in sessionStorage between Home and Explore; no personal information, backend, or account persistence. Product pages not implemented.

Step 04 CI run 50443990792 passed, including auth fix and Home generation (39 variants, 101300 bytes). Existing dependency peer warnings left unchanged. Step 05 visual and runtime QA still required. Original OS chrome excluded; system font and accessible accent changes remain. No new dependencies.

## Step 06 — Store

Sources design/store.svg (393 x 1281) and design/store-1.svg (393 x 852). /store implements Store, Product and Kategori tabs, search, coupon, sample sale, product rows, favorites, category list, share sheet. /store/preview/share opens original Kategori/share state. Source mismatch: Nike Official Store label over Adidas logo in share card retained only on original preview; live share uses Adidas and actual local /store URL. Original sample URL displayed only as placeholder in original preview, never sent. Copy and native share operate on actual URL; social marks are simplified and direct provider integrations unavailable. Coupon is demo only; three source dots are decorative because only one complete coupon supplied. Clipped third cards in each store row have no image pattern and stray Vans text, omitted instead of inventing products. Category counts are mock; only Running Duramo has a supported name-based category match, other selections show empty state. Product tab derived from supplied six products, no separate original state. Source price and timer are mock, no real checkout. Store is a detail route (no bottom tab bar in source); return links and back to Explore provided. Home/Explore Adidas logo now links to /store; remaining brands retain filters.

Shared asset verification: store patterns 0,5 and store-1 patterns 0,5 compare payload and transforms with Home/Explore. Reuse Home Adidas logo and Explore Courtbl product; generate larger share logo from same source and five new product crops plus four category crops (one has same PNG but distinct transform). 30 new WebP variants, no new dependencies. Shared ProductCard, ShopImage, ShopIcon, favorites; BottomNav remains on main tabs only. System fonts, larger touch targets, contrast adjustments, simplified social symbols and demo notices intentionally differ from original. CI step 05 passed, 18 Explore WebPs 54208 bytes; new CI and visual QA needed.

## Step 07 — Product Details

Source design/product.svg (393 x 1544), untouched. /product redirects to /product/adidas-courtbl, the original Adidas Lifestyle Courtblock Shoes Men detail. /product/[id] statically enumerates known catalog IDs from Home, Explore, Store and the new New Balance 237 recommendation. Unknown ID returns notFound. All ProductCard image/title links use their real catalog ID, never redirect unrelated products to Courtblock. Other products have only known name, price, brand and catalog photo; no invented stock, ratings, description or seller. Original hero is one supplied PNG crop rotated 45 degrees with decorative side panels, dots, shadow and orbit; no other angles and no real 360 viewer. Original stock 5 Pair Left, Sold 50, 4.7 (69 Reviews) and Nike Official Store 4.9 / 7932 sold are mock data. Seller mismatch intentionally retained and explained; Visit store disabled, separate Adidas demo link. Original Lorem ipsum reproduced and labeled placeholder. Original recommendations preserved, not algorithmic. Purchase buttons, chat and more/360 controls disabled; no cart, checkout or order logic added. Back link to Explore; native browser back returns to actual prior screen.

Asset pipeline verifies five exact PNG/crop matches: hero matches Home banner pattern 8 but needs larger output; Nike logo and three recommendation images reuse existing WebP. Generate six new variants for larger hero and unique NB237 image. Shared ProductCard, ShopImage, ShopIcon and useDemoFavorites. Product details mostly Server Components; local favorites client islands only (and Next Link). Source layout adapted for accessibility, safe-area, sticky purchase bar, explicit demo notes, system fonts and contrast. Step 06 CI run 50444717289 passed; Store 30 variants 76416 bytes. No new packages. Step 07 CI, visual comparison and runtime measurements pending.

## Step 08 — Add to Cart

Source design/add-cart.svg (393 x 852), untouched. Native dialog over Courtblock detail: backdrop 20%, corners 26px, 361 x 200 image container, original unrotated 308 x 132 crop, sample $149,00 and Stock: 5, Black/White/Green, size 39–45 (39 styled unavailable), Black/42 default. /product/preview/add-cart opens quantity 3 ($447) in an empty session; live Add to cart starts at 1. Quantity clamps to remaining demo capacity. Only Courtblock supports addition; other product variants absent. No photos for other colors; source image unchanged. No checkout, cart page, wishlist, stock check or server purchase.

Shared cart model validates product ID, color, size, integer quantity and cumulative demo limit 5. Identical variants merge, distinct variants stay separate. Integer cents. sessionStorage only holds product ID, color, size, quantity; invalid rows and unknown fields discarded; in-memory fallback. Native dialog focus trap, Escape, close, focus restoration, backdrop click, scroll on short screens, radio inputs, safe areas. Home sample badge 9 replaced by actual demo count (cart route remains disabled). No new dependencies. Three source PNG/crop references verified in prepare-product.mjs; no additional WebPs. Six unit tests added to CI using Node 24 native type stripping. Step 07 CI passed, Product 60568 bytes. Step 08 CI and visual QA pending. Demo notices, larger tap targets and close button intentionally adapt source.

## Step 09 — Wishlist

Four 393 x 852 SVGs, three unique: wishlist-2.svg and wishlist-drag.svg exact duplicate Git blob 2709c0c7f5a66d8de11ec4e56b0a77713cf5bac2. /wishlist live session, /wishlist/preview/initial, /wishlist/preview/collections and /wishlist/preview/drag (same fixture), /wishlist/preview/folder. Original sample products Stadt, Spencer, Courtblock, Vans; collection Summer sneakers. Preview fixtures isolated from live session, live legacy favorites never overwritten by sample fixtures. Source drag overlay and pointer represented by selected product outline and explicit move controls, not fake OS pointer. Original drag composition includes items also in cover; preview intentionally shows all four cards while live root shows ungrouped only. Folder view has no BottomNav in source. Native desktop drag/drop plus touch/keyboard Move buttons and destination selection; create named collection, open, add from existing favorites, move to ungrouped, delete collection without deleting favorites, remove heart cleans membership. One collection per product is a prototype design decision. No real account, sharing or server storage. V2 sessionStorage migration reads old array if new state absent, mirrors legacy IDs, validates persisted membership, falls back in memory. Shared existing hook API unchanged. Original four product crops reused; 7 separate decorative/cover crops produce 21 variants; 14 shared references checked and identical SVG checked in asset preparation. No new dependencies; eight Node tests wired into CI. Step 08 CI passed. Additional controls/notes, system fonts, contrast and responsive geometry are intentional adaptations. Visual QA and measured performance pending.

## Step 10 — Cart

Sources cart.svg and cart-2.svg (393 x 852). /cart live empty or existing session, /cart/preview/initial and /cart/preview/remove isolated sample fixtures. Original first two selected: Piero Greys 42 x1 $99 and Spencer Brown 42 x3 $447, total $546. NB237 Brown 42 x1 $126 and Vans Army 42 x1 $129 unselected. cart-2 background erroneously repeats NB instead of Spencer with stale $546 total; use coherent first fixture for confirmation, retain NB remove target and original crop. Original address shown only in preview; live address not collected. Native modal confirmation No/Delete, touch swipe and accessible Edit/Delete, selection, select all, quantity and empty state. Variant badges read-only; no unsupported variant options. Source swipe visual adapted. Checkout disabled. No backend, payment or inventory verification.

Keep drops-demo-cart-v1 key and old Courtblock row shape; selected defaults true. Known cart SVG variants and per-product prices supported in shared model. Limit five per product across variants (Courtblock previous limit preserved); other products use same explicit demo UI cap, not stock. Existing Add to cart stays Courtblock-only, no new product purchase flows. Integer-cent line and selected totals; no seed into live storage. Home badge now navigates to /cart, Product footer includes View cart. Preview state isolated. Four identical crops across Cart SVGs and five PNG matches verified, distinct transforms require 15 new WebP variants. No new dependencies. Eight additional cart tests in existing CI. Step 09 CI passed; Step 10 CI/browser QA pending. Accessible controls, extra labels, sample address isolation and corrected inconsistent fixture intentionally adapt original.

## Step 11 — Checkout

Original checkout.svg 393 x 1376, one Piero Greys/42 x2 ($198) with $10 shipping, $5 tax, $1/unit damage protection, $1 service fee, $15 voucher; original total $201. The SVG displays unchecked protection and Not yet voucher despite including both amounts; preview intentionally enables both for consistent $201. Original subtotal typo &198 corrected to $198. /checkout reads only selected lines from existing session cart; empty or deselected state has no fees. Cart Checkout link active only for selected live rows, isolated cart previews cannot leak into live checkout. /checkout/preview isolated fixture, sample address and historical Nov 1–3 copy marked non-live, no real address entry. Live starts with protection and voucher off; fixed sample fees and $15 optional voucher, no real rates or discounts. Shipping method shows source fee only, no invented carrier/tariff. QRIS/Gopay/Dana native radio controls, other unnamed logos represented by simple marks, no integrations. Local optional seller note is never transmitted or persisted; user warned against personal information. Place an order only validates selected rows, named payment method and explicit demo acknowledgment, then reports no order/payment/message; no cart clearing, order number, provider calls or payment input. Product direct checkout remains disabled to avoid bypassing cart selection. Reuse CartPhoto extracted from Cart, existing ShopImage/ShopIcon, shared integer-cent cart model. Checkout original Piero crop identical to Cart; QRIS PNG generates three lossless WebP variants. Seven new Node tests in CI. Step 10 CI passed, Cart 49176 bytes. No dependencies or source SVG changes. Accessibility, added demo notices, corrected inconsistent preview, simplified unnamed payment symbols and responsive layout are intentional adaptations. Browser visual QA and new CI pending.

## Step 12 — Add Review

Source add-review.svg 393 x 930; original Courtblock product, 2 items, five gold stars, original sample review photograph, nine selectable tags and supplied positive feedback text. /review opens blank local draft from Courtblock Product Details ("Try review demo"); no order verification or purchase claim. /review/preview is isolated with sample 2 items, five stars, five highlighted tags, photo and original text, labeled fictional source content. Native radio group rating 1–5; tags toggle, feedback optional max 1000 chars (prototype constraints); no auto-generated review. Upload media uses local file picker, JPEG/PNG/WebP only, max 3 photos and 5 MiB each, signature check, browser decode errors handled, blob URLs revoked on removal/unmount. No uploads, storage, EXIF processing or publication; warning against personal information. Submit validates locally and explicitly reports no review published, sent or verified. No mutation of cart, ratings or user profile. Reuse Product Model, ShopImage, ShopIcon and source star path. Shared Courtblock PNG has different crop, plus unique review photo: six new responsive WebP variants, exact 134 x 100 source media clipped to 100 x 100. Seven Node unit tests added to CI; no dependencies added. Step 11 CI passed, Checkout three variants 746 bytes. Extra demo labels, 44px touch targets, explicit media removal, responsive layout and neutral initial state are intentional adaptations. Browser QA and new CI pending. No Messages or Profile implementation.

## Step 13 — Messages

Source design/message.svg 393 x 852, five original shop snippets and historical display times, search store name, All/Read/Unread, Edit, five avatars and BottomNav. Original says 2 unread while three orange dots are present; use source dots and derive count 3. Preserve visible truncated text without completing it. /message is a clearly labeled sample inbox, /message/preview is independent with identical initial source rows. Read/unread state is page-local, no persistence or real notifications. Search by store, filter, empty state, open a native modal displaying only the original sample snippet, mark read on opening, edit selection and bulk mark read/unread. No fabricated chat history or replies. /message/context/store/adidas and /message/context/product/[id] are supplemental local draft screens (no source detail design), linked from Store and Product Details. Product context never asserts seller identity; original Adidas/Nike seller mismatch remains unresolved. Draft validates locally only, no sending, storage, order tracking or WebSocket. All five avatars reuse Home crops, verified PNG and transforms in prebuild; zero new assets/dependencies. Seven unit tests wired into CI. Step 12 CI passed; Review six WebPs 30190 bytes. New CI and browser QA pending. Extra accessible controls, demo notes, corrected count and local context screens are deliberate adaptations. Profile not started.

## Step 14 — Profile

Source design/profile.svg 393 x 1086. /profile neutral demo guest, /profile/preview original sample portrait and name with masked phone, original English/Light, push on and Face ID off. Eight quick actions and nine settings; original icon paths reused. Profile preferences are page-local, preset aliases only, no free-form personal data. Optional Dark mode scoped to profile, not global. Push and Face ID switches are UI-only; no browser permission, biometric API or authentication. Order/History/Address/Payment/Rewards/Password/Terms panels describe unconnected functionality; no fake history, coupon, legal terms or account. Rating and Help link to existing review and message demos. Live My account and Order expose local cart/favorite counts; preview never exposes them. Logout explicitly resets only profile preferences, not auth, cart or wishlist. Three 48/96/144 avatar WebPs. Seven tests in CI. STEP 13 CI passed; remove two unused imports in Cart and Review. All five BottomNav tabs enabled. No dependencies added.

## Final implementation audit

14 planned stages implemented in code, 24 source SVG files, 23 unique blobs (wishlist-2 and wishlist-drag duplicate). npm run audit:design validates source manifest, unique blob count and route file existence. This is structural coverage, not browser visual acceptance. npm test executes all six test files (50 tests authored). Previous 43 tests covered by STEP 13 CI; final CI pending at commit. Planned 159 generated WebPs, previously confirmed 156 / 456332 bytes. Original SVG and dependency lock must remain unchanged. Pending final CI, visual comparisons at 320/360/393/430 px, real browser keyboard and screen-reader tests, interaction regression, Lighthouse and Core Web Vitals measurements. Prototype is not production commerce: no real accounts, purchases, payments, inventory, notifications, messaging or reviews.

## Expansion v2 — SCREEN 025 OTP Verification

Register: [Markdown](master-screen-register-v2.md) / [JSON](master-screen-register-v2.json). Preserves original 24 source hashes. Only 025 added; 026–140 planned. Live signup and sign-in lead to /auth/otp after existing local validation; no personal fields are transferred and original six preview routes retain their existing flow. Fixed local sample 246810, 30s reset cooldown and 120s expiry, single native numeric input, paste, inline errors and explicit guest completion. No SMS, actual phone verification, auth token, account, credentials persistence, network or new dependency. New OTP design derived from existing login tokens, not an original SVG. Seven tests and register integrity check in CI. Browser QA and new CI pending.

## Expansion v2 — SCREEN 026 Forgot Password

SCREEN 025 CI Run #16 passed (57 tests). /auth/forgot-password linked from live Sign In, reuses extracted CountrySelector (existing six source Auth preview variants retained) and Auth CSS/UiIcon. Non-editable masked sample contact with explicit checkbox, no actual contact data. Country change clears confirmation; cancel preserves country. Continue opens /auth/otp?purpose=recovery using shared OTP model and existing timer/code. Recovery OTP mode returns to sign-in after local validation, no account lookup, password change or reset page. No real SMS, credential storage, account enumeration, or new dependencies. Seven recovery tests, registry 025 CI-passed / 026 implemented-pending, audit verifies 140 entries, 24 source hashes and 114 remaining planned. Browser visual QA and current CI pending. 027 not implemented.

## Expansion v2 — SCREEN 027 Reset Password

SCREEN 026 CI #17 failed on two ESLint errors (country-selector missing brace, unescaped apostrophe in Forgot Password); corrected both without dependency changes. Existing peer-dependency warnings remain. /auth/reset-password is a standalone local demo linked only from successful recovery-purpose OTP in normal navigation. Reused Auth CSS, UiIcon, shared PasswordField extracted from signup, Recovery and OTP models. Sample DropsDemo27, 8–128 characters, exact confirmation, independent visibility, inline errors and requirements, optional sample fill. Local successful validation clears both inputs and visibility, shows inline result, no SCREEN 028. No actual password/account change, recovery token, credential storage, network or authorization claim. Seven new Node tests. Both 026 and 027 CI pending; 025 passed previously. Register 140 entries, 113 planned, 24 originals preserved. Browser QA pending.

## Expansion v2 — SCREEN 028 Password Changed

Run #18 passed all 71 tests, lint, audits and production build; 026–027 confirmed. Shared AuthResult reused by Registration Complete and static /auth/password-changed. UiIcon success restores two exact original green paths from login-5.svg (7px stroke), replacing approximation without modifying design. Registration copy and destinations retained. Reset validates, clears fields and visibility, then router.replace to fixed result route. Result is explicitly a standalone demo; no proof of actual password verification, account access or change. Return to sign in only. Seven new tests and register audit; 112 remaining planned, 029 not implemented. Existing peer warnings unchanged. New CI and visual acceptance pending.

## Expansion v2 — SCREEN 029 Social Login

Run #19 passed 78 tests and build. Three source providers Google/Facebook/Apple linked from live Sign In and Sign Up. /auth/social/[provider] with validated mode, generic unsupported state, ProviderConsent, original logos, UiIcon, Auth CSS, local Continue demo state and shared AuthResult. Cancel/back fixed to original auth mode; guest link explicit. No provider login page, OAuth, credential collection, permission, account, token or persistence. Original auth preview behavior retained. Seven tests and audit update; 111 planned entries. No new dependencies or images. Current CI and browser visual QA pending; 030 not implemented.

## Expansion v2 — SCREEN 030 Session Expired / Authentication finale

Run #20 passed 85 tests and build. /auth/session-expired is an opt-in standalone local fixture, linked from live Profile My account. Reuses AuthResult with optional illustration/details (default success preserved), UiIcon, Auth CSS, read-only useDemoCart and useDemoFavorites. Fixed Return to sign in and Continue as guest links; no writes, expiry timer, logout, token, middleware or actual account. Seven tests and register audit; 110 planned entries. See [Authentication module audit](authentication-module-audit-v2.md). New CI and browser QA pending, 031 not implemented.

## Expansion v2 — SCREEN 031 Search

Run #21 passed 92 tests; Authentication 025–030 all CI-confirmed. /search uses existing canonical catalog, product and brand WebP, shared SearchField integrated in Home/Explore without removing inline filters. Local deterministic match and six product suggestions, tab-scoped recent queries max ten (matching queries only, 80 chars), defensive parsing, memory fallback, removal and Clear all; fixed return routes, native keyboard focus and direct product links. No search API, AI, popularity, results route or new dependencies. Ten tests and register audit. 109 planned entries, 032 not created. New CI and browser QA pending.

## Expansion v2 — SCREEN 032 Search Results

Run #23 passed all 102 tests. /search/results uses shared existing search catalog and full unique matching results, exact count, two-column ProductCard grid with shared favorites. Search submit navigates to results; local history unchanged (matching-only), query and origin bounded and URL-encoded. Search and Product Details return preserve query; default detail back to Explore retained. Query appears in browser URL, no personal input requested. Editing is draft until submit; blank submit returns Search. Basic no-match text only; no separate 033, filter/sort or new dependencies. Nine new tests, 111 total authored, 108 remaining planned. New CI and browser QA pending.

## Expansion v2 — SCREEN 033 Search Empty

Run #24 passed 111 tests. Actual zero-match SearchEmptyState replaces basic text; no extra page. Preview state=empty defaults to unknown only without q; never hides real matches. Original normalized query and 0 count preserved. New minimal inline SVG, Edit search focuses/selects draft, Clear search preserves history/favorites and origin, Back to browsing fixed. Up to four catalog-backed brand alternatives with exact counts and existing responsive logos, token relevance then source order, normal submit/history integration. Blank query distinct. Eight new tests and updated regression/audit, 119 total authored, 107 planned. No new dependencies or raster assets. New CI and browser QA pending; 034 not created.

## Expansion v2 — SCREEN 034 Categories

Run #25 passed 119 tests. /categories uses title-evidenced overlapping taxonomy: Lifestyle 5, Men Footwear 4, Sneakers 3, Running 1, 10/12 distinct classified. Original Store fixture counts and unsupported Kids/Women not reused. CategoryModel, CategoryCard/Grid, existing representative product WebP, SearchField, ShopIcon and BottomNav; local name filter, empty/clear, keyboard focus and fixed origin. Home/Explore explicit entry under inline search. Category click temporarily uses existing Search Results only when IDs match exact membership. No dedicated 035 route, new dependencies or images. Nine tests, 128 total authored, 106 planned; CI and browser QA pending.

## Expansion v2 — SCREEN 035 Category Products

Run #26 passed 128 tests. /categories/[slug] prebuilds four confirmed groups; unknown slug 404. CategoryCard links dedicated route, membership exact ID set, scoped submitted query, exact counts, local empty/clear, shared ProductCard/WebP/favorites/BottomNav. Context includes category, origin, submitted q and directory filter cq; ProductBackLink validates current product membership, default/search paths preserved. No new storage or dependencies, no filter/sort/036. Nine tests, 137 authored, 105 planned. Browser and current CI pending.

## Expansion v2 — SCREEN 036 All Brands

Run #27 passed 137 tests/lint/audits but failed Turbopack build (dynamicParams incompatible with cacheComponents). Removed segment export, retained static params/notFound and adjusted test. /brands uses ten original logos, five with confirmed products and five logo-only, exact Brand ID counts, alphabetical grouping, local name filter/empty/clear, native keyboard controls, shared components and BottomNav. Home/Explore link to directory. Known brand scope in existing Search Results, no new brand product page; preserves context via ProductBackLink, validates current brand, no general history writes from scoped queries. Ten new tests; 147 authored, 104 planned. Both 035/036 CI pending; no 037 or new dependency/assets. Browser QA pending.

## Expansion v2 — SCREEN 037 Filter Products

Run #28 passed all 147 tests and production build. Shared FilterSheet on search, brand and category results; validated integer-cent price, exact brand/category IDs, documented demo sizes only, draft/reset/cancel/apply, exact preview and group count, URL state including Product Details return. Native dialog, safe area, no new dependencies or persistence, no sort. Twelve tests, 159 total authored, 103 planned. Current CI/browser QA pending.

SCREEN 037 follow-up: Run #29 failed obsolete 035 FilterSheet prohibition; assertion updated to verify required integration, no SortSheet. Preview now includes q=Adidas. Filtered category empty copy corrected. Fresh CI pending.

## Expansion v2 — SCREEN 038 Sort Products

Run #30 passed 159 tests, lint, audits and build. Shared SortSheet with five allowlisted stable modes after FilterModel, integer-cent price reuse, unknown prices last, native radio dialog, draft/reset/cancel/apply and safe-area footer. URL sort preserves filters and scope on query/filter changes and Product Details return; default omitted. No new dependencies, persistence, invented ranking or SCREEN 039. Eleven new tests, 170 authored, 102 planned; current CI and browser QA pending.
