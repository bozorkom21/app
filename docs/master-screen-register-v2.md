# DROPS — MASTER SCREEN REGISTER 2027 v2.0

Baseline: `73ac260aaa2442ec9e6b84cfa4a00b7ced5dce6b`. 140 entries; 24 preserved original SVGs (23 unique), 116 expansion entries. Screen IDs remain stable. Routes for planned entries are proposals, not active endpoints. Hash/route fragments identify states, sheets and fixtures rather than separate pages. P0 critical / P1 important / P2 optional. Status baseline-implemented = source-mapped implementation, not browser-certified; implemented-ci-passed = implementation passed CI (visual QA separate); implemented-ci-pending = code added, CI/visual QA not yet confirmed; planned = not built.

## Design tokens

```json
{
  "base": {
    "viewport": "393 x 852 CSS px reference; max-width 430; test 320/360/393/430",
    "font": "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif (existing app; original font outlines, no new font)",
    "colors": {
      "background": "#FFFFFF",
      "primary": "#1B1B1B",
      "muted": "#6B6B6B",
      "border": "#DEDEDE",
      "divider": "#F0F0F0",
      "surface": "#F6F6F6",
      "success": "#169953",
      "accent": "#F47C3E",
      "accentText": "#A84716",
      "selected": "#FFEFE7",
      "error": "#C52629",
      "errorStroke": "#FF4345"
    },
    "spacing": [
      4,
      8,
      12,
      16,
      20,
      24,
      28,
      32,
      38,
      40,
      44,
      48,
      64
    ],
    "radius": [
      8,
      12,
      24,
      26
    ],
    "type": "12/18 caption; 14/21 body; 16/20 controls; 24/29 auth heading",
    "control": "48px primary; at least 44px actionable target where possible; input font >=16px; 16px gutters; safe-area-insets",
    "focus": "2px #169953 outline with offset; non-color-only state",
    "motion": "No animation by default; honor prefers-reduced-motion",
    "theme": "Light source default; Dark/System planned as explicit scope, not global implementation in 025"
  },
  "profiles": {
    "original": "Existing per-route source tokens; preserve all SVG hashes",
    "auth": "64px safe top; 28px heading gap; 38px content gap; 12px radius; 48px CTA; 6 OTP cells, 8px gap, 56px height",
    "catalog": "16px gutters; 12px cards; 2-column product grid; responsive existing WebP; 48px search",
    "product": "12px images; 16px gutter; 48px CTA; 24–26px modal radius; sample orange variants",
    "checkout": "12px cards; 48px CTA; integer cents; divider #F0F0F0",
    "orders": "12px cards; 16px gutter; status text + color; 48px actions",
    "message": "48px row avatar; 16px row gap; 12px fields; readable local status",
    "profile": "52px settings; 56px action icons; 12px gap; 36x20 switch with 44px hit area",
    "support": "16px gutters; 14/21 body; 48px action; 12px panels",
    "system": "Centered empty state; 16px gutters; stable geometry; 48px recovery action; semantic live status"
  }
}
```

## Common acceptance gates
- Compare existing source at reference size; new design has no original SVG, compare against approved tokens/spec instead.
- Test 320, 360, 393, 430 CSS px and landscape/short view; no horizontal overflow; safe-area and keyboard scrolling.
- Keyboard and touch actions, visible focus, semantic labels, meaningful state announcements, contrast; WCAG 2.2 AA target, not certification.
- Use Server Components by default; smallest necessary client boundary; no new dependency without approval; responsive local WebP only where useful.
- Use original data or explicitly labeled synthetic fixtures. No actual account, OTP, orders, payment, delivery, review, notification, message, personal-data collection or real server operations.
- Keep previews isolated from live demo state; cancel must not mutate data; unknown IDs and empty/error states handled.
- TypeScript, lint, regression tests, production build; browser screenshot comparison and performance measurement required separately before claiming visual acceptance.

## Complete register

### Original Design

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 001 | Splash Screen | P0 | `/splash` | page | SplashLogo | Continue into onboarding | original | Logo and destination match the source | baseline-implemented | `design/splashscreen.svg` / `a188fe45437998f1e23d725b8fda042e204ae699` |
| 002 | Onboarding | P0 | `/onboarding` | page | Onboarding | Choose sign up or sign in | original | Both auth entry links work and mosaic retains its crop | baseline-implemented | `design/onboarding.svg` / `1a5762ce8ba498a7dba8947f888a56d91b13c089` |
| 003 | Sign Up | P0 | `/auth/preview/signup` | fixture | AuthFlow | Enter sample name and phone | original | Required fields and country selector work | baseline-implemented | `design/login.svg` / `e287bcdd94810f4f92207988f1eb0a4b7c1f39fa` |
| 004 | Country Selector | P0 | `/auth/preview/country` | sheet | AuthFlow, CountrySelector | Choose country and dismiss | original | Modal focus returns and no country is committed on cancel | baseline-implemented | `design/login-1.svg` / `978dfb58f970185713719a859c048b1ec298c089` |
| 005 | Country Selected | P0 | `/auth/preview/country-selected` | fixture | AuthFlow, CountrySelector | Confirm sample country | original | Selected dial code is applied on confirmation | baseline-implemented | `design/login-2.svg` / `0f1f424ec97620aa0bff4a6f5eb24a210860673e` |
| 006 | Phone Error | P0 | `/auth/preview/phone-error` | fixture | AuthFlow, ErrorText | Correct invalid phone | original | Error is associated with input and clears on correction | baseline-implemented | `design/login-3.svg` / `656946d8b476c2e5188fdb693ac9a455301e19a1` |
| 007 | Password Error | P0 | `/auth/preview/password-error` | fixture | AuthFlow, ErrorText | Enter sample password, toggle visibility | original | Short password is rejected without creating an account | baseline-implemented | `design/login-4.svg` / `16081ae47efbeb265c32251f0f86f06f630e250a` |
| 008 | Registration Complete | P0 | `/auth/preview/complete` | fixture | AuthFlow | Start demo shopping | original | Preview is explicitly not an authenticated account | baseline-implemented | `design/login-5.svg` / `af9409c72bced1f0839215a387a4f080c43886d2` |
| 009 | Home | P0 | `/home` | page | HomeCatalog, ProductCard, BottomNav | Search, brand filter, favorites, cart | original | Catalog filters and cart badge reflect local data | baseline-implemented | `design/home.svg` / `55bef43b250354317a000959ba86b7184c1f2e4a` |
| 010 | Explore | P0 | `/explore` | page | ExploreCatalog, ProductCard, BottomNav | Browse and filter sections | original | Search and See All work without duplicate entries | baseline-implemented | `design/explore.svg` / `2e63e2cdf3669d9da682273a812e89c7ab041a33` |
| 011 | Store | P0 | `/store` | page | StoreFlow, ProductCard, ShopImage | Browse store and open product | original | Source product cards and navigation remain intact | baseline-implemented | `design/store.svg` / `7884fff40c4ce31317c4a606a010484c19d51352` |
| 012 | Store Share | P1 | `/store/preview/share` | sheet | StoreFlow, ShareSheet | Copy or share sample link | original | Cancel closes and copy is honest about outcome | baseline-implemented | `design/store-1.svg` / `29619b240c00b0a1bf7fb0a6825435297164b09f` |
| 013 | Product Details | P0 | `/product/[id]` | page | ProductDetails, PurchaseActions | Read product, favorite, choose variants | original | Unknown IDs reject, only supported variants are offered | baseline-implemented | `design/product.svg` / `a02a503b5bf51749afbbcba4081b3ba9de9b6100` |
| 014 | Add to Cart | P0 | `/product/preview/add-cart` | sheet | PurchaseActions, CartModel | Choose source variant and quantity | original | Cumulative demo limit and integer-cent subtotal hold | baseline-implemented | `design/add-cart.svg` / `8eb810b0d249493af54556c6e88e1a82fa3e0061` |
| 015 | Wishlist | P0 | `/wishlist/preview/initial` | fixture | WishlistFlow, ProductCard | Create collection and remove favorite | original | Fixture does not overwrite saved favorites | baseline-implemented | `design/wishlist.svg` / `7d2244ed4c74c6e4c7602bb91e6fa2f1fdc26360` |
| 016 | Wishlist Collections | P0 | `/wishlist/preview/collections` | fixture | WishlistFlow | Open collection or move saved product | original | Collection membership stays consistent | baseline-implemented | `design/wishlist-2.svg` / `2709c0c7f5a66d8de11ec4e56b0a77713cf5bac2` |
| 017 | Wishlist Drag | P1 | `/wishlist/preview/drag` | fixture | WishlistFlow | Drag or use keyboard Move | original | Same source blob as 016; no fabricated visual difference | baseline-implemented | `design/wishlist-drag.svg` / `2709c0c7f5a66d8de11ec4e56b0a77713cf5bac2` |
| 018 | Wishlist Folder | P0 | `/wishlist/preview/folder` | fixture | WishlistFlow, ProductCard | Add or move saved items | original | Deleting folder preserves favorites | baseline-implemented | `design/wishlist-folder-1.svg` / `c409dbf81be8a697a6b981fef70a3a73021d7596` |
| 019 | Cart | P0 | `/cart/preview/initial` | fixture | CartFlow, CartPhoto | Select items, adjust quantity | original | Selected subtotal follows line quantities | baseline-implemented | `design/cart.svg` / `79389c7ad840d541a1cf4917c7b378f77babf6be` |
| 020 | Cart Remove | P0 | `/cart/preview/remove` | sheet | CartFlow, CartPhoto | Cancel or confirm removal | original | Cancel is non-destructive and confirmation updates totals | baseline-implemented | `design/cart-2.svg` / `3088500ffab12c23fb6f80383f8c633ad3fe31b6` |
| 021 | Checkout | P0 | `/checkout/preview` | fixture | CheckoutFlow, CartPhoto | Choose sample options and validate | original | Original reconciled fixture totals 20100 cents; no order | baseline-implemented | `design/checkout.svg` / `6dc5566e7c8afec0805650997f4192f1fdb48780` |
| 022 | Add Review | P1 | `/review/preview` | fixture | ReviewFlow, ReviewStar | Rate, tag, preview media | original | No published review and object URLs cleaned up | baseline-implemented | `design/add-review.svg` / `c262e4e72199bd4935e3207064e756d2df34e877` |
| 023 | Messages | P1 | `/message/preview` | fixture | MessageFlow, BottomNav | Search, filter, mark read | original | Unread count derives from sample rows | baseline-implemented | `design/message.svg` / `389a4d507fb74cff76e281a0752bce8acbc5a14b` |
| 024 | Profile | P0 | `/profile/preview` | fixture | ProfileFlow, BottomNav | Open settings and switch local preferences | original | Sample identity isolated, phone masked | baseline-implemented | `design/profile.svg` / `aa51753e36db183a3241bb9ee2ada20a685219dd` |

### Authentication

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 025 | OTP Verification | P0 | `/auth/otp` | page | OtpFlow, UiIcon, OtpModel | Enter six digits, paste, validate, reset demo code | auth | Incomplete, incorrect, expired and correct code states work; no SMS or account | implemented-ci-passed | New design |
| 026 | Forgot Password | P0 | `/auth/forgot-password` | page | ForgotPasswordFlow, CountrySelector, UiIcon, RecoveryModel, OtpModel | Choose country, confirm masked sample contact, continue to recovery-purpose OTP, cancel or return to sign in | auth | Only masked sample contact; country changes reset confirmation; shared OTP purpose has safe return; no account lookup, SMS or actual password reset | implemented-ci-passed | New design |
| 027 | Reset Password | P0 | `/auth/reset-password` | page | ResetPasswordFlow, PasswordField, UiIcon, RecoveryModel, OtpModel | Continue from successful recovery OTP, enter and confirm sample password, toggle visibility independently, validate locally, clear fields and open result | auth | 8–128 characters, exact match, accessible inline errors, clear both fields on local success; no credential persistence or account change | implemented-ci-passed | New design |
| 028 | Password Changed | P1 | `/auth/password-changed` | fixture | AuthResult, UiIcon, RecoveryModel | Open after valid local reset form, inspect labeled standalone result fixture, return to sign in | auth | Original two green paths and stroke; safe demo-only copy, fixed sign-in destination; no credential, account mutation or recovery authorization | implemented-ci-passed | New design |
| 029 | Social Login | P1 | `/auth/social/[provider]` | page | ProviderConsent, SocialEntry, AuthResult, UiIcon, SocialLoginModel | Open provider from live Sign In or Sign Up, continue local demo or cancel, unsupported provider fallback, return to original auth mode or browse as guest | auth | Strict three-provider allowlist; fixed internal return routes, no raw unsupported ID displayed, no provider requests, credentials, consent grant, token or account; local result only | implemented-ci-passed | New design |
| 030 | Session Expired | P1 | `/auth/session-expired` | fixture | SessionNotice, AuthResult, UiIcon, SessionNoticeModel, Shared Demo Cart, Shared Demo Favorites | Open explicit local fixture from live Profile My account or direct route; return to sign in or continue as guest; read current cart quantity and favorites count | auth | Clearly labeled non-authenticated fixture; fixed internal links with keyboard focus; read-only cart/favorites summary; no session expiry, logout, token, middleware or mutation | implemented-ci-passed | New design |

### Search & Discovery

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 031 | Search | P0 | `/search` | page | SearchFlow, SearchField, RecentQueries, SearchModel, ShopIcon, ShopImage, Product Model | Open from Home or Explore; type and clear query; choose brand or recent query; submit to Search Results; remove or clear history; keyboard navigate suggestions and open Product Details | catalog | Case-insensitive catalog matching, six suggestions and ten deduplicated matching submitted queries per tab, memory fallback, fixed internal results route; no external search or popularity | implemented-ci-passed | New design |
| 032 | Search Results | P0 | `/search/results` | page | SearchResultsFlow, SearchField, SearchModel, RecentQueries, ProductCard, ShopImage, ShopIcon, Shared Demo Favorites, ProductBackLink | Submit query from Search, see all matches and exact count, edit and resubmit, clear input and reuse recent queries, toggle shared favorites, open details and return to same query | catalog | Full unique catalog matches, two-column responsive grid, exact count, bounded query and allowlisted origin/view, matching-only history; shared SearchEmptyState for real zero matches; no filters/sort | implemented-ci-passed | New design |
| 033 | Search Empty | P1 | `/search/results?state=empty` | state | SearchEmptyState, SearchResultsFlow, SearchField, SearchModel, RecentQueries, ShopIcon, ShopImage | Show actual zero results and original normalized query; Edit search selects existing input; Clear search returns to clean Search; choose existing brand alternative; back to origin | catalog | No stale product cards or forced empty state, actual catalog-derived alternative counts, max four alternatives, accessible native controls and fixed internal routes; preview uses default nonmatching query only when q absent | implemented-ci-passed | New design |
| 034 | Categories | P0 | `/categories` | page | CategoriesFlow, CategoryModel, CategoryCard, CategoryGrid, SearchField, ShopImage, ShopIcon, BottomNav | Open from Home or Explore; filter category names; clear empty search; keyboard navigation; open dedicated Category Products preserving directory filter | catalog | Explicit title evidence, unique counts, representative member images, disclosed overlap, dedicated category links; no unsupported categories | implemented-ci-passed | New design |
| 035 | Category Products | P0 | `/categories/[slug]` | page | CategoryProductsFlow, ProductGrid, CategoryModel, SearchField, SearchModel, ProductCard, ShopImage, ShopIcon, BottomNav, Shared Demo Favorites, ProductBackLink | Open confirmed category, see exact members and counts, submit search within category, clear, toggle favorites, open product and return with category/query/directory filter/origin | catalog | Only allowlisted represented slugs statically generated; unknown slug 404; exact ID membership, scoped matching and two-column responsive grid, accurate count and empty state, fixed internal context-aware links; no filter or sort sheet | implemented-ci-passed | New design |
| 036 | All Brands | P1 | `/brands` | page | BrandsFlow, BrandModel, BrandCard, BrandGrid, SearchField, ShopImage, ShopIcon, BottomNav, SearchResultsFlow, ProductBackLink | Open from Home or Explore, filter brand names, A–Z groups, inspect confirmed and logo-only counts, open exact brand-scoped Search Results, return with directory query | catalog | Ten source logos, exact unique Brand ID product counts, noninteractive logo-only entries, native keyboard navigation, empty state, safe fixed routes and exact brand scope; no popularity, official store or invented inventory | implemented-ci-passed | New design |
| 037 | Filter Products | P0 | `/search/results?q=Adidas#filters` | sheet | FilterModel, FilterSheet, SearchResultsFlow, CategoryProductsFlow, ProductCard, ShopIcon | Open native bottom sheet, edit price/brand/category/confirmed sizes, preview exact count, Apply or Reset draft or Cancel, clear applied groups, restore URL state and return from product details | catalog | Integer cents and validated bounds; OR within group AND across groups; exact scope intersection, unknown size excluded only with size active, no size 39; separate draft/applied state, native dialog keyboard/focus, bounded filter URL, no inventory inference; sorting preserves filter selection | implemented-ci-passed | New design |
| 038 | Sort Products | P0 | `/search/results?q=Adidas#sort` | sheet | SortModel, SortSheet, FilterModel, FilterSheet, SearchResultsFlow, CategoryProductsFlow, ProductCard, ShopIcon | Open native bottom sheet, choose one of five modes, Apply/Reset draft/Cancel, maintain filters and product navigation context | catalog | Stable ordering after exact scope/search/filter, default relevance preserved, unknown price last, no input mutation, allowlisted URL mode, native keyboard/focus, no fabricated popularity, ratings, sales or dates | implemented-ci-passed | New design |
| 039 | New Arrivals | P1 | `/new-arrivals` | page | NewArrivalsModel, NewArrivalsFlow, ProductGrid, ProductCard, SearchField, FilterSheet, SortSheet, ShopImage, ShopIcon, BottomNav, Shared Demo Favorites, ProductBackLink | Open from Home or Explore See All; browse deduplicated source collection; submit scoped search, apply filters/sort, toggle favorites; product details roundtrip | catalog | Only explicit source New Arrival sections, canonical product IDs, honest source-empty and filtered-empty states, exact counts, no release timestamps, no stock inference, URL context preserved | implemented-ci-passed | New design |
| 040 | Recently Viewed | P2 | `/recently-viewed` | page | RecentlyViewedModel, RecentlyViewedFlow, ProductViewRecorder, CatalogProductGrid, ProductCard, SearchField, FilterSheet, SortSheet, ShopImage, ShopIcon, BottomNav, Shared Demo Favorites, ProductBackLink | Record valid actually opened visible Product Details, inspect local history, scoped search/filter/sort, remove single entries, clear all, favorite, return with URL context | catalog | Empty initial history, known IDs only, deduplication and 20-entry cap, isolated sessionStorage key and memory fallback, no timestamps or analytics, exact counts and empty states, no prefetch/preview writes | implemented-ci-passed | New design |

### Product Experience

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 041 | Product Gallery | P0 | `/product/[id]/gallery` | page | ProductGalleryModel, ProductGallery, GalleryEntry, GalleryContext, ShopImage, ShopIcon, DetailIcon, ProductBackLink | Open original photo gallery from actual Product Details; exact counter, native full-screen dialog, bounded inline magnification/reset, conditional thumbnails/swipe/keyboard navigation, context-preserving back | product | Known product IDs only, one confirmed image per current catalog product, no fake angles or 360; zoom enlarges original pixels, navigation only when multiple images, native dialog and reduced motion; preserve validated search/filter/sort/collection context | implemented-ci-passed | New design |
| 042 | Product Zoom | P1 | `/product/[id]/gallery#zoom` | state | ZoomModel, ZoomViewer, ProductGallery, GalleryContext, ShopImage, ShopIcon, DetailIcon | Open full-screen #zoom; continuous pinch, double tap 1x/2x, bounded drag, keyboard arrows and +/-/0, button steps and Reset; Escape/close return with context | product | Contained original aspect ratio, 1–3x finite clamp, per-axis pan limits, anchored pinch, pointer cancellation, accessible non-gesture alternatives, hash state and fixed validated context, no inferred image details | implemented-ci-passed | New design |
| 043 | Size Guide | P0 | `/product/[id]#size-guide` | sheet | SizeGuideModel, SizeGuideSheet, ProductDetails, PurchaseActions, CartModel, FilterModel, ShopIcon, DetailIcon | Open read-only guide from actual product or current Add to Cart; view documented size labels, disabled source option or unknown state; read foot measurement steps and close with focus and purchase draft retained | product | Exact existing product size evidence, separate selector/cart-example/unknown states, no conversion or fit inference, no cart mutation, native dialog, fixed product hash and query preservation, safe area and reduced motion | implemented-ci-passed | New design |
| 044 | Product Specifications | P1 | `/product/[id]#specifications` | state | SpecificationModel, SpecificationList, ProductDetails, Product Model, CategoryModel, BrandModel, CartModel, SizeGuideModel, ShopIcon, DetailIcon | Open product hash disclosure; expand catalog, documented variant and technical groups; inspect known source labels and unknown/empty rows; close with focus and query context preserved | product | Canonical title and brand, exact existing category membership and size guide, Courtblock selector colors only, explicit missing technical properties, no fabricated values or cart mutations, native keyboard disclosure, reduced motion | implemented-ci-passed | New design |
| 045 | Product Reviews | P0 | `/product/[id]/reviews` | page | ProductReviewModel, RatingSummary, ReviewList, ProductReviewsEntry, ProductDetails, ProductBackLink, ReviewModel, ShopImage, ShopIcon, DetailIcon | Open product reviews from actual Product Details; read original aggregate or unknown state separately from available texts; filter only documented text ratings; return with validated product context | product | Static known catalog IDs and unknown-ID notFound, Courtblock 4.7/69 source aggregate only, zero supplied published texts, other aggregate unknown; fictional Add Review draft excluded, no invented review distribution, identity, dates, media or purchase verification | implemented-ci-passed | New design |
| 046 | Review Details | P1 | `/product/[id]/reviews/[reviewId]` | page | ReviewDetailModel, ReviewDetail, ProductReviewModel, ReviewModel, ReviewList, RatingSummary, ProductBackLink, ShopImage, ShopIcon, DetailIcon | Open only actual source review links; validate product ownership, show known/unknown review or unavailable state, return to review list with rating filter and catalog context | product | No synthetic review IDs or static params; actual dynamic params under Suspense, unknown product notFound, invalid or unrelated review unavailable; zero published texts, no fictional author/rating/date/media or verification; source aggregate separate | implemented-ci-pending | New design |
| 047 | Review Media | P1 | `/product/[id]/reviews/[reviewId]/media` | page | MediaViewer | Navigate supplied review photos | product | Only approved sample media displayed | planned | New design |
| 048 | Product Share | P1 | `/product/[id]#share` | sheet | ShareSheet | Copy link or native share | product | User initiates sharing; errors and cancel handled | planned | New design |
| 049 | Product Unavailable | P1 | `/product/[id]?state=unavailable` | state | AvailabilityNotice | Browse alternatives | product | Fixture only; purchase action disabled without stock claim | planned | New design |
| 050 | Product Comparison | P2 | `/compare` | page | ComparisonTable | Add or remove products | product | Only supported comparable attributes; no invented specs | planned | New design |

### Store

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 051 | All Stores | P1 | `/stores` | page | StoreGrid, SearchField | Browse sample stores | catalog | No seller verification implied | planned | New design |
| 052 | Store Information | P1 | `/stores/[id]/about` | page | StoreInfo | Read supplied details | catalog | Unknown address and policies explicitly absent | planned | New design |
| 053 | Store Reviews | P1 | `/stores/[id]/reviews` | page | ReviewList | Browse labeled fixtures | catalog | No synthetic reputation claims | planned | New design |
| 054 | Store Products | P1 | `/stores/[id]/products` | page | ProductGrid, FilterBar | Browse store catalog | catalog | Seller-product mapping must be confirmed or labeled sample | planned | New design |
| 055 | Followed Stores | P2 | `/followed-stores` | page | StoreGrid, EmptyState | Follow or unfollow local samples | catalog | No subscription network calls | planned | New design |

### Checkout

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 056 | Delivery Addresses | P0 | `/checkout/addresses` | page | AddressList | Choose sample address | checkout | Selection is local; no real address persisted | planned | New design |
| 057 | Add Address | P0 | `/checkout/addresses/new` | page | AddressForm | Enter fixture or cancel | checkout | Demo fields validated; no real personal data requested | planned | New design |
| 058 | Edit Address | P1 | `/checkout/addresses/[id]/edit` | page | AddressForm | Edit sample address | checkout | Cancel preserves previous sample | planned | New design |
| 059 | Address Confirmation | P1 | `/checkout/addresses#confirm` | dialog | AddressSummary | Confirm or return | checkout | Selected sample address only | planned | New design |
| 060 | Shipping Method | P0 | `/checkout#shipping` | sheet | ShippingOptions | Choose sample delivery option | checkout | No invented real carrier; totals derive from fixture | planned | New design |
| 061 | Delivery Time | P1 | `/checkout#delivery-time` | sheet | DeliverySlots | Choose sample slot | checkout | No real delivery guarantee | planned | New design |
| 062 | Available Vouchers | P1 | `/checkout/vouchers` | page | VoucherList | Select sample voucher | checkout | Eligibility and discount calculated locally | planned | New design |
| 063 | Apply Promo Code | P1 | `/checkout/vouchers#code` | sheet | PromoField | Enter sample code and clear | checkout | Invalid code does not alter totals | planned | New design |
| 064 | Payment Methods | P0 | `/checkout/payment-methods` | page | PaymentOptions | Choose original sample method | checkout | No provider calls or collection of payment data | planned | New design |
| 065 | Add Payment Method | P1 | `/checkout/payment-methods/new` | page | PaymentDemoNotice | Choose non-financial fixture | checkout | Never accept card numbers or financial credentials | planned | New design |
| 066 | Order Confirmation | P0 | `/checkout/confirm` | page | OrderSummary, CartPhoto | Review selected lines and demo fees | checkout | Integer-cent totals agree with cart; no order submission | planned | New design |
| 067 | Payment Processing | P0 | `/checkout/preview/payment-processing` | fixture | PaymentStatus | Inspect processing state | checkout | Static labeled fixture; no actual transaction or polling | planned | New design |
| 068 | Payment Success | P0 | `/checkout/preview/payment-success` | fixture | PaymentStatus | Inspect success state | checkout | Sample only; no fake receipt or actual payment | planned | New design |
| 069 | Payment Failed | P0 | `/checkout/preview/payment-failed` | fixture | PaymentStatus | Return to sample payment options | checkout | No real transaction failure implied | planned | New design |
| 070 | Order Success | P0 | `/checkout/preview/order-success` | fixture | OrderStatus | Inspect confirmation design | checkout | No real order number or server order | planned | New design |

### Orders

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 071 | My Orders | P0 | `/orders` | page | OrderList, OrderTabs | Browse sample status tabs | orders | All records visibly fictional; no checkout mutation | planned | New design |
| 072 | Pending Orders | P0 | `/orders?status=pending` | state | OrderList, OrderTabs | Filter pending fixtures | orders | Only matching sample records shown | planned | New design |
| 073 | Processing Orders | P0 | `/orders?status=processing` | state | OrderList, OrderTabs | Filter processing fixtures | orders | Status matches canonical local fixture | planned | New design |
| 074 | Shipping Orders | P0 | `/orders?status=shipping` | state | OrderList, OrderTabs | Filter shipping fixtures | orders | No live tracking claim | planned | New design |
| 075 | Completed Orders | P0 | `/orders?status=completed` | state | OrderList, OrderTabs | Filter completed fixtures | orders | Completion does not imply actual receipt | planned | New design |
| 076 | Cancelled Orders | P1 | `/orders?status=cancelled` | state | OrderList, OrderTabs | Filter cancelled fixtures | orders | No payment refund implied | planned | New design |
| 077 | Order Details | P0 | `/orders/[id]` | page | OrderDetail, CartPhoto | Inspect items and summary | orders | Unknown fixture ID rejected; totals consistent | planned | New design |
| 078 | Order Tracking | P0 | `/orders/[id]/tracking` | page | TrackingTimeline | Inspect sample shipment stages | orders | No invented live position or real tracking ID | planned | New design |
| 079 | Delivery Details | P1 | `/orders/[id]/delivery` | page | DeliverySummary | View sample delivery info | orders | No personal address or real courier claim | planned | New design |
| 080 | Confirm Receipt | P0 | `/orders/[id]#receipt` | dialog | ConfirmDialog | Confirm or cancel local action | orders | Confirmation changes only demo fixture | planned | New design |
| 081 | Cancel Order | P0 | `/orders/[id]#cancel` | dialog | CancelDialog | Start local cancellation or dismiss | orders | Cancel action does not change real orders | planned | New design |
| 082 | Cancellation Reason | P1 | `/orders/[id]/cancel` | page | ReasonForm | Choose sample reason | orders | Required reason and cancel behavior | planned | New design |
| 083 | Order Cancelled | P1 | `/orders/[id]/preview/cancelled` | fixture | OrderStatus | View sample outcome | orders | No real cancellation or refund claim | planned | New design |
| 084 | Order Receipt | P1 | `/orders/[id]/receipt` | page | ReceiptPreview | Inspect sample receipt | orders | Marked non-fiscal and sample-only | planned | New design |
| 085 | Buy Again | P2 | `/orders/[id]#buy-again` | sheet | ReorderPreview | Review supported local cart items | orders | Only confirmed variants admitted; cap enforced | planned | New design |

### Returns & Refunds

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 086 | Return Request | P0 | `/returns/new` | page | ReturnForm, OrderItemPicker | Select sample item | orders | No actual return request; eligible fixture only | planned | New design |
| 087 | Return Reason | P0 | `/returns/new#reason` | state | ReasonForm | Choose sample reason | orders | Reason required before local continuation | planned | New design |
| 088 | Return Evidence | P1 | `/returns/new#evidence` | state | LocalMediaPicker | Add or remove local photos | orders | Raster validation and URL cleanup; no upload | planned | New design |
| 089 | Refund Method | P1 | `/returns/new#refund` | state | RefundOptions | Choose sample method | orders | No bank or card information collected | planned | New design |
| 090 | Return Confirmation | P1 | `/returns/confirm` | page | ReturnSummary | Review and locally validate | orders | No refund or submission claimed | planned | New design |
| 091 | Return Tracking | P1 | `/returns/[id]` | page | ReturnTimeline | Browse sample return status | orders | No live carrier or refund status claimed | planned | New design |
| 092 | Refund Success | P1 | `/returns/preview/refund-success` | fixture | RefundStatus | Inspect sample result | orders | Clearly fictional; no money movement | planned | New design |

### Messages & Notifications

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 093 | Chat Conversation | P0 | `/message/[id]` | page | ChatThread, LocalDraft | Read supplied snippets and compose draft | message | No generated seller replies or send action | planned | New design |
| 094 | Chat Product Attachment | P1 | `/message/[id]#product` | sheet | ProductPicker | Attach sample product to local draft | message | Only known catalog IDs; no send | planned | New design |
| 095 | Chat Media | P1 | `/message/[id]#media` | sheet | LocalMediaPicker | Preview local files | message | No upload and object URLs revoked | planned | New design |
| 096 | Chat Information | P1 | `/message/[id]/info` | page | ChatInfo | Read sample context | message | No invented contact identity | planned | New design |
| 097 | Notifications Center | P0 | `/notifications` | page | NotificationList | Filter labeled sample notifications | message | No browser permission or fabricated live notifications | planned | New design |
| 098 | Notification Details | P1 | `/notifications/[id]` | page | NotificationDetail | Inspect fixture and navigate known destination | message | Unknown ID handled; no fake real event | planned | New design |
| 099 | Notification Settings | P1 | `/profile/notifications` | page | PreferenceSwitches | Toggle local preferences | message | No push subscription or permission request | planned | New design |

### Profile & Account

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 100 | Edit Profile | P0 | `/profile/edit` | page | ProfileForm | Edit non-personal preset alias | profile | No real profile update or personal data collection | planned | New design |
| 101 | Change Avatar | P1 | `/profile/edit#avatar` | sheet | LocalMediaPicker | Preview and clear local avatar | profile | No upload or persistence of photo | planned | New design |
| 102 | Personal Information | P1 | `/profile/personal` | page | SampleIdentityForm | Inspect or edit fixture only | profile | No real identity input stored | planned | New design |
| 103 | Change Phone Number | P1 | `/profile/phone` | page | SamplePhoneField | Choose masked sample contact | profile | No actual phone verification | planned | New design |
| 104 | Change Password | P0 | `/profile/password` | page | PasswordField | Validate sample password and confirmation | profile | No real password sent or stored | planned | New design |
| 105 | Security Settings | P1 | `/profile/security` | page | PreferenceSwitches | Inspect local security preferences | profile | No actual biometric or session controls | planned | New design |
| 106 | Language Selection | P1 | `/profile/language` | page | LanguageList | Choose supported language | profile | No claim of complete translation for unavailable locales | planned | New design |
| 107 | Appearance Settings | P1 | `/profile/appearance` | page | ThemeSelector | Choose Light, Dark, System | profile | Scope and actual supported theme clearly indicated | planned | New design |
| 108 | My Vouchers | P1 | `/profile/vouchers` | page | VoucherList | Inspect sample offers | profile | No real rewards or coupons issued | planned | New design |
| 109 | My Reviews | P1 | `/profile/reviews` | page | ReviewList | Inspect labeled local fixtures | profile | No published or verified reviews implied | planned | New design |
| 110 | Edit Review | P1 | `/profile/reviews/[id]/edit` | page | ReviewFlow | Edit local sample draft | profile | No real review updated | planned | New design |
| 111 | Rewards | P2 | `/profile/rewards` | page | RewardsEmpty | Inspect illustrative loyalty design | profile | No real balance or redeemable value | planned | New design |
| 112 | Account Management | P1 | `/profile/account` | page | AccountSettings | Inspect account options | profile | No real account or security claims | planned | New design |
| 113 | Delete Account | P0 | `/profile/account#delete` | dialog | ConfirmDialog | Inspect confirmation or cancel | profile | No account deletion or destructive data mutation | planned | New design |
| 114 | Logout Confirmation | P1 | `/profile#logout` | dialog | ConfirmDialog | Reset only demo preferences | profile | Cart and favorites remain intact | planned | New design |

### Help & Support

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 115 | Help Center | P1 | `/help` | page | HelpSearch, FaqList | Browse local help topics | support | No connected support agent implied | planned | New design |
| 116 | FAQ Categories | P1 | `/help/categories` | page | FaqCategoryList | Browse prototype help topics | support | Known category links resolve | planned | New design |
| 117 | FAQ Article | P1 | `/help/articles/[slug]` | page | FaqArticle | Read authored help content | support | Unknown article handled; no invented seller policy | planned | New design |
| 118 | Contact Support | P1 | `/help/contact` | page | LocalDraftForm | Validate sample support draft | support | No actual ticket or email sent | planned | New design |
| 119 | Support Tickets | P2 | `/help/tickets` | page | TicketEmpty, TicketList | Inspect sample status or empty view | support | No fabricated live support requests | planned | New design |
| 120 | Terms of Service | P0 | `/legal/terms` | page | LegalPlaceholder | Read legal-document status | support | No invented enforceable terms; owner approval required | planned | New design |
| 121 | Privacy Policy | P0 | `/legal/privacy` | page | LegalPlaceholder | Read data handling and policy status | support | No unsupported legal or compliance claims | planned | New design |
| 122 | About DROPS | P2 | `/about` | page | AboutContent | Read prototype information | support | Version and scope grounded in repo | planned | New design |

### System States

| ID | Screen / state | P | Route | Kind | Components | Interaction | Token profile | Screen acceptance | Status | Source |
|---|---|---|---|---|---|---|---|---|---|---|
| 123 | Empty Cart | P0 | `/cart?state=empty` | state | EmptyState | Explore catalog | system | Fixture cannot delete live cart | planned | New design |
| 124 | Empty Wishlist | P0 | `/wishlist?state=empty` | state | EmptyState | Browse products | system | Fixture cannot clear live favorites | planned | New design |
| 125 | Empty Messages | P1 | `/message?state=empty` | state | EmptyState | Reset filters | system | No live messages fabricated | planned | New design |
| 126 | Empty Orders | P1 | `/orders?state=empty` | state | EmptyState | Browse catalog | system | No order history claimed | planned | New design |
| 127 | Empty Notifications | P1 | `/notifications?state=empty` | state | EmptyState | Return home | system | No new notification generated | planned | New design |
| 128 | Skeleton Home | P0 | `/home?state=loading` | state | ProductSkeleton | Inspect loading layout | system | No infinite motion with reduced motion; stable geometry | planned | New design |
| 129 | Skeleton Product | P0 | `/product/[id]?state=loading` | state | ProductDetailSkeleton | Inspect loading layout | system | Reserved image geometry and aria-busy | planned | New design |
| 130 | Skeleton Search | P1 | `/search/results?state=loading` | state | ProductSkeleton | Inspect loading results | system | No fake progress percentage | planned | New design |
| 131 | Skeleton Orders | P1 | `/orders?state=loading` | state | OrderSkeleton | Inspect loading list | system | No fabricated order information | planned | New design |
| 132 | No Internet Connection | P0 | `/preview/system/offline` | fixture | OfflineState | Retry local fixture | system | No false connectivity detection | planned | New design |
| 133 | Network Error | P0 | `/preview/system/network-error` | fixture | ErrorState | Retry or return | system | Preserves local state; no fake request | planned | New design |
| 134 | Server Error | P1 | `/preview/system/server-error` | fixture | ErrorState | Retry or return | system | No stack trace or private data exposed | planned | New design |
| 135 | Page Not Found | P1 | `/preview/system/not-found` | fixture | NotFoundState | Return home | system | Unknown routes handled without redirect loop | planned | New design |
| 136 | Maintenance Mode | P2 | `/preview/system/maintenance` | fixture | MaintenanceState | Return or dismiss | system | No fabricated maintenance schedule | planned | New design |
| 137 | Application Update | P2 | `/preview/system/update` | fixture | UpdateNotice | Dismiss or inspect info | system | No unsolicited install or update | planned | New design |
| 138 | Permission Request | P1 | `/preview/system/permission` | fixture | PermissionNotice | Inspect rationale or cancel | system | No permission API invoked by fixture | planned | New design |
| 139 | Global Success State | P1 | `/preview/system/success` | fixture | StatusState | Dismiss or continue | system | Success copy identifies local demo action only | planned | New design |
| 140 | Global Error State | P1 | `/preview/system/error` | fixture | ErrorState | Dismiss or retry | system | Error announced and recovery action available | planned | New design |

## SCREEN 025 design contract

New design derived from existing auth CSS and login SVGs; no original OTP SVG exists. Header back control, heading and description, explicit fixed demo code, six 56px cells, 8px gap, one semantic native numeric text input, 48px Verify code CTA, local countdown (30s resend cooldown / 120s expiry), error and local validation success, return to sign-in or browse as guest. No actual phone displayed, no autofill of real SMS codes, no network or account state. Existing six auth previews unchanged. New visual baseline requires browser acceptance. CI Run #16 passed. Screen 026 now adds a recovery-purpose entry into this existing OTP component.

## SCREEN 026 design contract

New derived design, no source SVG: 393 px reference, 361 px content, Auth heading 24/29, native shared country sheet, masked non-editable contact, 44px checkbox target, 48px CTA. Country change invalidates previous confirmation. Continue routes only to /auth/otp?purpose=recovery (no contact, credentials or account data in URL). OTP success in recovery mode returns to sign-in, explicitly no password reset. No account lookup, SMS, credential storage or reset page. Cancel country selection does not apply candidate. Existing Auth previews preserve source copy. 027–140 remain planned. Visual/browser QA and new CI pending.

## SCREEN 027 design contract

New derived design: Auth 393 px reference / 361 px content, 24/29 heading, shared PasswordField extracted from signup with source appearance, two 48px fields, independent visibility, 8–128 character requirements, exact confirmation, sample-only warning and optional sample fill. Recovery-purpose OTP verified state links to /auth/reset-password; direct route is a harmless standalone demo, not an authorized recovery session. Local submit clears both fields and visibility, displays an inline result only (not SCREEN 028). No request, credential storage, recovery token, account change or actual password reset. SCREEN 026 CI #17 failed lint: CountrySelector missing closing JSX brace and unescaped apostrophe, both corrected in this change; 026 remains pending confirmation, not marked passed. Existing dependency peer warnings left unchanged. 028–140 remain planned. Browser QA and current CI pending.

## SCREEN 028 design contract

CI Run #18 passed all 71 tests, lint, audits and production build; SCREEN 026–027 confirmed. Derived success screen at /auth/password-changed. Shared AuthResult reused in original Registration Complete; UiIcon success restores the two exact stroke paths from design/login-5.svg (green #169953, 7px stroke, 120px viewport centered on source symbol). The previous filled circle was an approximation; original SVG remains unchanged. Existing registration copy and destinations retained. New result uses explicit demo copy, 24/29 heading, centered layout, 48px Return to sign in CTA and existing safe-area footer. Reset validates locally, clears both fields and visibility, then replaces history with fixed result route. Direct result access is a labeled fixture, not proof of validation, identity or authorization. No actual password change or credential storage. Seven tests added; browser QA and new CI pending. SCREEN 029–140 remain planned.

## SCREEN 029 design contract

Run #19 passed all 78 tests, lint, audits and production build. Derived DROPS-only provider demo at /auth/social/[provider]?mode=signin or signup. Strict allowlist google/facebook/apple, existing original provider SVG icons and Auth CSS; 393px reference, 16px gutters, 44px back target, 56px logo container, 12px card radius, 48px CTA, Safe Area footer. Existing live Sign In and Sign Up links route to provider screen; six original auth preview routes retain prior unavailable behavior and source appearance. Continue changes local UI state only and reuses AuthResult. Cancel/back return to fixed originating auth page, with no credentials transferred. Unknown provider renders generic unsupported state without echoing raw ID. Invalid mode defaults to signin. No actual provider login/permission page, network/OAuth, account, credentials, tokens or persistence. Guest link is explicit. Seven tests in CI; 030–140 planned. Visual QA and current CI pending.

## SCREEN 030 design contract

Run #20 passed 85 tests, lint, audits and production build. /auth/session-expired is an explicit standalone fixture instead of a blocking dialog, because no real session exists; reachable via live Profile → My account → Preview session notice, or direct route. Original Profile preview unchanged. Reuses AuthResult with optional illustration/details (default success geometry preserved), existing UiIcon lock/check, Auth CSS and safe-area footer. 393px reference, 361px content, 120px neutral illustration, 24/29 heading, 12px radius, 48px CTA, 44px secondary action. Native links and focus outline, read-only shared cart quantity and favorites count. No mutation of either store; no timer, storage writes, token, session middleware or logout. Seven tests including cart line/selection and wishlist collection preservation checks at model level. Browser interaction and visual QA pending; 031–140 remain planned. See [Authentication technical audit](authentication-module-audit-v2.md).

## SCREEN 031 design contract

Run #21 passed 92 tests, lint, structural audits and production build. Search is a new derived design at /search, 393px reference, 361px content, 48px search field, 16px gutters, 44px action targets, 56px product thumbnails, existing responsive WebP. Home/Explore reuse SearchField with explicit Search all link and preserve their original inline filters. Search origin is allowlisted. Product suggestions use the canonical existing catalog and full known Courtblock title, case-insensitive all-token matching and deterministic exact/prefix/substring ranking (source order tie); max six. Browse brands only includes brands represented by catalog products; no popularity claims. Enter or product selection records a matching normalized query only, max 80 characters, ten deduplicated recent searches per tab, sessionStorage with memory fallback and validation; no personal data requested or analytics. History supports reuse, individual remove, Clear all, no default history. Native keyboard focus, ArrowDown/Up, Escape and Tab; product links open existing details. No full results page, dedicated Search Empty screen, filters or other expansion. 032–140 planned; new CI/browser QA pending.

## SCREEN 032 design contract

Run #23 (50454109025) passed all 102 tests, lint, audits and production build for SCREEN 031. /search/results?q=...&from=home|explore uses shared canonical search catalog, all unique matches in existing rank order (not limited to six), exact count, 393px reference, 361px content, 12px grid gap, two columns, existing ProductCard/ShopImage/ShopIcon and shared favorites. Search submit now opens results for any nonempty normalized query, including zero matches; only matching queries enter tab-scoped history. Editing is a draft until submitted; clear reveals recent queries when available; empty submission returns to Search. Basic no-match text only, not SCREEN 033. Query is bounded to 80 characters and URL-encoded; browser history/URL may contain submitted text, so users are told not to enter personal information. Search and Results back links preserve origin and query, ProductCard optional productHref and a small Suspense-wrapped ProductBackLink preserve search context without changing normal Product Details routes or static params. Browser back also retains URL context; scroll restoration not explicitly implemented. No fake products, ratings, availability, popularity, search API, filter or sort. Nine new tests; 033–140 remain planned, current CI and browser QA pending.

## SCREEN 033 design contract

Run #24 (50454694401) passed all 111 tests, lint, audits and production build. SearchEmptyState is an actual zero-match state of /search/results, not a separate page. Registry preview /search/results?state=empty supplies the default query "unknown" only if q is absent; explicit q (including blank) always wins and real results take precedence. Original normalized submitted query and count stay in header; no stale cards. New inline 120px SVG derived from DROPS search icon style, neutral #F6F6F6 surface and #1B1B1B stroke, 361px content at 393px, 48px primary and 44px secondary, safe-area via shared CSS. Edit search selects current draft in native search field; Clear search returns to /search with origin but no query, preserving history and favorites. Back to browsing returns to fixed Home/Explore. Alternatives are at most four existing represented brands, ranked by number of partial query tokens found in brand/product text, then source order; each uses existing ShopImage logo and actual result count. No AI correction, fabricated popularity or external calls. Selecting a brand submits via the same Search Results flow, matching-only local history. Blank query remains initial guidance, not no-match state. Native Tab/Enter/Space, focus indicators and existing Escape clear supported. Eight new tests; 034–140 planned. New CI/browser visual and accessibility QA pending.

## SCREEN 034 design contract

Run #25 (50455893987) passed 119 tests, lint, structural audits and production build. /categories?from=home|explore is a derived two-column directory (393px reference, 361px content, 12px column gap, 12px radius, existing ProductCard-like WebP crops and shared search geometry/BottomNav). Explicit whole-word matches in canonical product titles only: Lifestyle 5, Men Footwear 4, Sneakers 3, Running 1. Overlap allowed; 10 of 12 unique products have explicit category evidence. Men is not inferred from a photograph or brand; excludes Women/Menswear. Kids/Women and original Store sample counts are not used. The Store original preview remains unchanged. First canonical member supplies original photo. Shared SearchField gets optional accessible label (default unchanged). Local category-name filter, empty/clear, native keyboard navigation, Enter/ArrowDown to first link, Escape clears. Home/Explore gain explicit 44px entry below existing search without changing inline filters. Existing BottomNav reused without marking any tab as current page. Category selection temporarily opens existing Search Results only if exact ID set equals category membership; otherwise a labeled noninteractive card, no false result set. No dedicated /categories/[slug] or other new screen. No category filter persistence, fabricated popularity, data or dependencies. Nine new tests; 035–140 planned. Browser QA/current CI pending.

## SCREEN 035 design contract

Run #26 (50456487264) passed 128 tests, lint, structural audits and production build. /categories/[slug] statically generates only four represented categories (Lifestyle 5, Men Footwear 4, Sneakers 3, Running 1); generateStaticParams and notFound for unknown slugs (dynamicParams removed in SCREEN 036 for Cache Components compatibility). Membership is exact deduplicated product IDs from CategoryModel, not approximate search. Existing ProductGrid uses ProductCard, responsive WebP, shared favorites and BottomNav. 393px reference, 361px content, 12px grid gap, 48px shared SearchField, 44px actions and safe area. Search applies on submit to current category members only, using SearchModel, with exact count and basic local zero-match state; clear restores full category. Native keyboard navigation, Escape clears and ArrowDown focuses first product. Query bounded/normalized at UI boundary; no personal data requested; URL includes submitted query. CategoryCard/Grid now use dedicated category route. Return links preserve origin, submitted category query and directory filter, including blank query; ProductBackLink validates the category is a member of the current product using canonical title and falls back to prior search or Explore navigation. Explicit category-directory back restores directory filter. Browser history scroll and unsaved drafts are not explicitly restored. No new storage, filters, sort, brands screen, invented product attributes or dependencies. Nine new tests; 036–140 remain planned, current CI and browser QA pending.

## SCREEN 036 design contract

Run #27 (50457619943) passed all 137 tests, lint and audits but failed production build because dynamicParams is incompatible with cacheComponents. Removed that segment export and updated regression assertion, retaining static params and explicit notFound. Both 035–036 await new CI. /brands uses all ten original exploreBrands with their original Home/Explore WebP logo groups and source labels (Convers retained), exact unique product IDs from canonical searchCatalog. Five with products (Adidas 6, New Balance 2, Piero 2, Nike 1, Vans 1), five logo-only (Aerostreet, Compass, Convers, Geoff Max, Ventela). 393px reference, 361px content, 60px logos, two-column cards, 12px gap/radius, shared SearchField, BottomNav, native Tab/Enter and Escape, live filter, A–Z groups and empty state. Logo-only cards are noninteractive. Home and Explore gain All brands link without changing inline filters. Existing Search Results accepts an exact known brand ID scope, supports query within that scope and fixed brand directory return; invalid ID shows generic unavailable state. No invented inventory, ratings, affiliation, new store route or Filter Products sheet. ProductBackLink validates actual brand, preserves submitted query and directory filter. Brand-scoped searches do not change general Recent Queries. Ten new tests; 147 total authored; 104 planned. Browser QA and new CI pending.

## SCREEN 037 design contract

Run #28 (50458315053) passed all 147 tests, lint, audits and production build; 035 Cache Components fix confirmed. Reusable native dialog FilterSheet on general and brand-scoped Search Results and Category Products, /search/results?q=Adidas#filters preview. 393px reference, max430, 16px gutters, 24px sheet top radius, 48px actions, safe-area footer, scrollable body, 44px native controls. Global facet options derived from canonical catalog (price $89–169, five represented brands, four title-confirmed categories) with exact preview within current query and brand/category scope. Price integer cents, inclusive bounds, blank unrestricted, reject out-of-range/reversed/malformed. OR within group, AND across groups, active count counts groups (0–4). Size evidence from add-cart.svg selectable 40–45 for Courtblock (39 disabled), cart.svg fixture size42 for Spencer, Piero Sneakers, NB237 and Vans Knu; unknown sizes excluded when active, not stock. Draft initialized on each open, Reset draft only, Cancel/backdrop/Escape discard, Apply commits validated URL f token, Clear filters clears applied. Query and fixed scope preserved on submit and Product Details return; URL parser strips unsupported values. Options global even in scoped results, so incompatible selections show zero; no sort, no new persistence or dependencies. Native dialog focus return, direct hash preview; actual browser QA pending. Twelve new tests, 159 authored, 103 planned. CI pending.

SCREEN 037 CI correction: Run #29 failed a superseded SCREEN 035 assertion that prohibited FilterSheet; updated to require shared FilterSheet and retain SortSheet prohibition. The registry preview now supplies the existing Adidas query to open filters with actual matching products. Category filtered-empty text distinguishes filter mismatch from missing catalog data. Fresh CI pending.

## SCREEN 038 design contract

Run #30 (50458969104) passed all 159 tests, lint, structural audits and production build. Reusable SortSheet on general and brand-scoped Search Results and Category Products, registry preview /search/results?q=Adidas#sort. Five allowlisted modes: default/relevance, price ascending/descending, name A–Z/Z–A. Stable ordering after scope, query and FilterModel, original order for ties, original rank for default, case-insensitive English collation, unknown prices last in both directions; reuse FilterModel priceCents. No mutation, inferred prices, popularity, ratings, sales or dates. Native dialog reuses FilterSheet geometry, 393px viewport reference, 16px gutters, 24px sheet radius, 44px trigger/close, 64px radio rows, 48px footer actions and safe-area padding. Separate local draft copied on opening, Reset draft only, Cancel/Escape/backdrop discard, Apply commits allowlisted sort URL param (default omitted). Existing filters, submitted query, brand/category and directory contexts preserved during query changes, filter changes and Product Details return; no new persistence. Old integration assertions updated for required SortSheet, no new arrivals route. Eleven new tests, 170 authored, 102 planned. Current CI/browser QA pending.

## SCREEN 039 design contract

Run #31 (50459958173) passed 170 tests, lint, structural audits and production build. /new-arrivals derives six unique canonical products from the reconstructed explicit New Arrival sections in design/home.svg (4), design/explore.svg (3 overlapping), design/store.svg (2). Source evidence is existing reconstructed data and prototype documentation; outlined SVG text was not independently visually revalidated. Home → Explore → Store source order, first occurrence wins, provenance retained. No dates, live stock or popularity inferred. Shared CatalogProductGrid extracted from Category Products; ProductCard/WebP/favorites retained. 393px reference, 361px content, two columns, existing safe-area BottomNav, 48px SearchField, native FilterSheet and SortSheet. Search within collection only, exact counts and distinct no-source/filtered/search empty states. URL q/f/sort/from preserved through product detail, only actual collection members get arrival back link. Home and Explore See All and explicit directory links open full collection; other Explore expansions remain. Previous inline filters and scroll on Home/Explore are not persisted; collection-specific query/filter/sort are retained. Global filter options reused, incompatible filters may yield zero. No new dependencies, assets, server endpoints or Recently Viewed. Nine tests, 179 authored, 101 planned. Current CI/browser QA pending.

## SCREEN 040 design contract

Run #32 (50460829394) passed 179 tests, lint, structural audits and production build. /recently-viewed starts empty. Validated ProductPage mounts a client effect recorder on actual visible detail pages only, not cards, prefetch or design preview. SessionStorage contains only deduplicated known product IDs (max20, currently 12 catalog IDs), no timestamps, identities, telemetry or server calls. Safe parser rejects malformed/oversized input, storage-denied fallback in memory, isolated key deletion, reload within the tab retains history when storage works. Default order most recently opened first even during scoped search; filter/sort after search. Clear all removes entire history regardless of current filters; per-item remove leaves favorites/cart/Recent Queries unchanged. Shared CatalogProductGrid optional remove action, focus restored to results heading after deletion, native search/FilterSheet/SortSheet, responsive images, 393px reference and safe-area BottomNav. Home/Explore directory entry, fixed back route and q/f/sort/from preserved in Product Details. Loading distinct from empty during hydration. No fabricated history or 041 gallery. Browser may restore cached routes differently; no guaranteed cross-tab persistence or pixel/WCAG/runtime acceptance. Twelve new tests; 191 authored, 100 planned. Current CI pending.

## Search & Discovery module technical audit (031–040)

031 Search: bounded local catalog suggestions and matching-only recent queries; CI #23. 032 Search Results: full deduplicated matches and product context; CI #24. 033 Search Empty: actual no-match with catalog alternatives; CI #25. 034 Categories: title-evidenced groups; CI #26. 035 Category Products and 036 All Brands: exact IDs, represented brands, Cache Components fix; CI #28. 037 Filter Products: integer-cent prices, documented size evidence, independent draft/applied; CI #30. 038 Sort Products: five stable modes; CI #31. 039 New Arrivals: source section membership; CI #32. 040 Recently Viewed: actual local history, pending CI. Shared URL helpers now support both collection routes. All ten entries implemented, nine confirmed at prior CI checkpoints; final aggregate CI and browser visual/accessibility/performance QA pending. No server search, inventory inference, fabricated ranking, behavioral profiles or new dependencies. The original 24 SVG files and lockfile are outside the change set. 041–140 remain planned. Historical source contracts describe earlier versions; latest contracts supersede interim behaviors.

### Search & Discovery — confirmed CI closure

Run #33 (50461703467), implementation commit 80090d9e8ce189f24e956a33af99db274a46b1ae, passed all 191 automated tests (12 Recently Viewed), ESLint, expansion/design audits and production build. SCREEN 031–040 are implemented and CI-confirmed; 041–140 remain planned. Verified Git tree: design fbeee25ebab0f822bb8081a44f63db7022b5ed94; package-lock.json 8bd63dd4bf7dd22395906ff7778ec30a491b40e6, unchanged. Browser-level functional, visual, accessibility and performance acceptance remains unverified; source assertions are not browser E2E. This final documentation-only status update supersedes earlier pending-CI notes.

## SCREEN 041 design contract

Search & Discovery technical acceptance: Run #33 (50461703467) and follow-up #34 (50461969170) confirmed all 191 tests, lint, expansion/design audits and production build, 031–040 CI-passed. /product/[id]/gallery enumerates canonical IDs via generateStaticParams and notFound; no incompatible dynamicParams export. All current products have one confirmed detail photograph. Courtblock uses existing product/court-hero 308×132 (308/616/924 responsive variants); other products use their existing canonical product crop 172×164 (172/344/516 variants). Gallery displays the unrotated supplied hero crop, not a synthetic angle; original detail decoration remains unchanged. Responsive variants are the same photo, not separate angles. Source evidence is current asset generation and original reconstruction, not independent visual comparison. 393px reference, max430, 16px gutters, 12px radius, 44px controls, 48px full screen CTA, native viewport-filling dialog (not browser Fullscreen API), scrollable 1/1.5/2/3x magnification and reset, no new detail generated. Exact count, no navigation for single photo; reusable multi-image thumbnail/arrow/swipe with bounded index and no swipe while zoomed. Keyboard arrows at base zoom, Escape native close, focus restored, reduced motion and safe areas. Context helper allowlists via/from, normalized query, brand/category, directory filters and validated f/sort; fixed Product Details back then existing ProductBackLink. Actual detail entry only, preview unchanged, gallery does not record a separate view. Unknown/failed image state with retry. No new dependencies, assets or #zoom state/SCREEN 042. Ten new tests (201 total authored); current CI and browser acceptance pending. The final documentation-only 040 acceptance remains valid.

## SCREEN 042 design contract

Run #35 (50462526725) passed 201 tests, lint, structural audits and production build. Product Zoom reuses the existing gallery full-screen native dialog at /product/[id]/gallery#zoom; explicit entry and direct hash, hashchange/popstate synchronization, close/Escape clears hash using replaceState (no extra history entry), focus returns to trigger. Fixed GalleryContext preserves query/filter/sort/collection context. ZoomViewer measures viewport via ResizeObserver, contains original image aspect ratio, uses centered transform and per-axis pan bounds with continuous finite 1–3x scale, anchored moving pinch midpoint, double tap within 300ms/28px toggles 1x/2x, pointer capture and cancellation, drag at zoom >1. One-photo products have no next/previous navigation; multi-image swipe at base zoom and arrows supported by GalleryModel. Non-gesture controls +/- (1,1.5,2,2.5,3), reset, keyboard +/-/0/Home and arrows for panning, Escape closes modal, 44px controls, 393px reference, safe-area and reduced motion. Full-screen viewer starts at 1x for each opening/photo; inline basic gallery zoom is independent. Reopening resets full-screen view. No extra history view record, new images, dependencies, inferred detail, 360 or Size Guide. Browser device gesture, keyboard and visual acceptance pending; unit tests verify geometry and source integration, not E2E. Twelve new tests, 213 authored, 98 planned. New CI pending.

## SCREEN 043 design contract

Run #37 (50463353304) passed all 213 tests, lint, expansion/design audits and production build. Size Guide /product/[id]#size-guide reuses exact filterOptions.sizeEvidence and CartModel selector constants; Courtblock labels 40–45, 39 disabled in source; Spencer, Piero Sneakers, NB237 and Vans Knu have one cart example label 42 each; seven other current products have no size evidence. Sizing system unspecified. No EU/US/UK/CM conversions, inventory claims, fit inference or invented ranges. Four general foot-measurement steps, no automatic recommendation. Read-only single native dialog, actual Product Details entry above purchase footer and Add to Cart size-field entry via imperative handle; opening over cart preserves current size, color, quantity and cart, native Escape/Done/backdrop close and focus to invoker. Direct #size-guide and hashchange/popstate supported; replaceState retains existing query without extra history entry, no server/storage operations. Original preview unchanged. Reuse add-cart sheet geometry, 393px reference, 16px gutters, 26px sheet top radius, 44px controls, 48px Done, scrollable body, safe-area footer, reduced motion. Ten new tests, 223 total authored, 97 planned. Runtime stacked dialog/focus, pixel and device QA pending; no SCREEN 044 or dependency/asset changes. New CI pending.

## SCREEN 044 design contract

Run #38 (50468762450) passed 223 tests, lint, structural audits and production build. Product Specifications at /product/[id]#specifications is a read-only inline disclosure on actual Product Details only, not a new route or modal. Model uses canonical productTitle, exact BrandModel membership, CategoryModel title-derived category labels, SizeGuideModel confirmed size evidence, CartModel Courtblock selector colors (Black/White/Green) only. Cart example size labels remain examples, not availability or fit. Cart example colors are not presented as a color range. No full materials, physical dimensions, weight, manufacturing country, technologies, certifications or warranty data supplied, all explicit unknown rows with technical empty state; no Lorem ipsum, stock, ratings, seller claims or fabricated data. Three semantic native details/summary groups, definition list rows with source labels, outer button aria-expanded/controls, direct hash and hashchange/popstate support, replaceState retains existing query and removes only own hash on close, focus to trigger. Other product/size guide/purchase state untouched. 393px reference, existing max430 and 16px gutters, 12px borders, 48px summary/entry, 44px close, reduced motion and existing page safe area. Nine tests, 232 authored, 96 planned. Browser runtime/visual/accessibility QA and new CI pending. SCREEN 045 and later remain planned; no new dependencies or assets.

## SCREEN 045 design contract

Run #39 (50469329446) passed 232 tests, lint, expansion/design audits and production build. /product/[id]/reviews statically enumerates actual catalog IDs and notFound for unknown ID; uses canonical title and existing ShopImage photo (product image, not review media). Only Courtblock aggregate 4.7 / 69 Reviews is documented in original product.svg reconstruction, labeled demo source aggregate, not live or verified reviews. Other products have unknown aggregate and count, not a fake zero rating. add-review.svg and ORIGINAL_REVIEW are fictional form preview/draft, not published evidence; existing /review local form remains unchanged and never updates aggregate/list. No supplied published individual review texts; zero available texts for every product, not zero real reviews. Model separates aggregate and product-specific validated source records; deduplication, optional known integer rating using ReviewModel type, native rating filter options and exact counts derive from supplied records only, hidden when no eligible ratings, no distribution inferred from aggregate. Test-only fixtures are not runtime data. ProductDetails aggregate uses same model; clickable source rating for Courtblock, separate View product reviews entry otherwise; original preview unchanged. ProductBackLink reuses existing GalleryContext validated details return with q/f/sort/via/category/brand/directory context, no extra view recorder. 393px reference, max430, 16px gutters, 88px original product thumbnail, 12px radius, 44px controls, safe-area, reduced motion and semantic native filter. No authors, dates, review photos, verified purchase, popularity, Review Details or new assets/dependencies. Ten new tests (242 total authored), 95 planned. New CI and runtime browser acceptance pending. Source evidence comes from existing reconstruction/documentation, not independent visual SVG verification.

## SCREEN 046 design contract

Run #40 (50472255571) passed 242 tests, lint, expansion/design audits and production build. /product/[id]/reviews/[reviewId] resolves actual request params inside Suspense for Cache Components; no generateStaticParams or fake review IDs, no change to next.config. Unknown product uses notFound; invalid review ID, missing/wrong-product/ambiguous record gives unavailable; no published texts gives empty unavailable state. Existing source model has no published records, so no review links rendered today. ReviewDetail can display only a validated matching published-design record; null individual rating remains unknown, reviewer/date not supplied, no generated media, verification, reactions or claims. Product thumbnail is original ShopImage, not review media. RatingSummary remains separate from individual record and now explains text availability accurately. Shared ProductBackLink supports return to reviews, existing GalleryContext validates catalog context; rating query is allowed only if present among documented text ratings, ReviewList initializes from it and builds links only from visible actual records. No new view recorder, review publication, storage or backend. 393px reference, max430, existing safe area and 16px gutters, 12px radius, 48px return CTA, native link keyboard navigation and reduced motion. Ten tests, 252 total authored, 94 planned. SCREEN 047 not created. New CI and browser runtime/visual acceptance pending.
