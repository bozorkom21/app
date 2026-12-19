import {readFile,access} from "node:fs/promises";
import {createHash} from "node:crypto";
const register=JSON.parse(await readFile("docs/master-screen-register-v2.json","utf8"));
const entries=register.screens;
if(entries.length!==140)throw Error("Expected 140 screen entries");
for(const [i,s] of entries.entries()){
 if(s.id!==String(i+1).padStart(3,"0")||!["P0","P1","P2"].includes(s.priority)||!s.route.startsWith("/")||!s.components.length||!s.interactions||!s.acceptance||!register.tokens.profiles[s.tokenProfile])throw Error("Invalid entry "+s.id);
 if(i<24){
  const data=await readFile(s.source);
  const hash=createHash("sha1").update("blob "+data.length+"\0").update(data).digest("hex");
  if(hash!==s.sourceSha||s.status!=="baseline-implemented")throw Error("Original changed "+s.id);
 }else if(i===24){
  if(s.route!=="/auth/otp"||s.status!=="implemented-ci-passed"||s.ciRun!==50450688981)throw Error("OTP registration mismatch");
  await access("app/auth/otp/page.tsx");
 }else if(i===25){
  if(s.route!=="/auth/forgot-password"||s.status!=="implemented-ci-passed"||s.ciRun!==50451719032)throw Error("Recovery registration mismatch");
  await access("app/auth/forgot-password/page.tsx");
 }else if(i===26){
  if(s.route!=="/auth/reset-password"||s.status!=="implemented-ci-passed"||s.ciRun!==50451719032)throw Error("Reset password registration mismatch");
  await access("app/auth/reset-password/page.tsx");
 }else if(i===27){
  if(s.route!=="/auth/password-changed"||s.status!=="implemented-ci-passed"||s.ciRun!==50452144533)throw Error("Password result registration mismatch");
  await access("app/auth/password-changed/page.tsx");
 }else if(i===28){
  if(s.route!=="/auth/social/[provider]"||s.status!=="implemented-ci-passed"||s.ciRun!==50452540013)throw Error("Social login registration mismatch");
  await access("app/auth/social/[provider]/page.tsx");
 }else if(i===29){
  if(s.route!=="/auth/session-expired"||s.status!=="implemented-ci-passed"||s.ciRun!==50453015004)throw Error("Session notice registration mismatch");
  await access("app/auth/session-expired/page.tsx");
 }else if(i===30){
  if(s.route!=="/search"||s.status!=="implemented-ci-passed"||s.ciRun!==50454109025)throw Error("Search registration mismatch");
  await access("app/search/page.tsx");
 }else if(i===31){
  if(s.route!=="/search/results"||s.status!=="implemented-ci-passed"||s.ciRun!==50454694401)throw Error("Search results registration mismatch");
  await access("app/search/results/page.tsx");
 }else if(i===32){
  if(s.route!=="/search/results?state=empty"||s.kind!=="state"||s.status!=="implemented-ci-passed"||s.ciRun!==50455893987)throw Error("Search empty registration mismatch");
  await access("app/search/search-empty-state.tsx");
  const flow=await readFile("app/search/results/search-results-flow.tsx","utf8");
  if(!flow.includes("<SearchEmptyState")||!flow.includes("resolveSearchResultsQuery"))throw Error("Search empty integration missing");
 }else if(i===33){
  if(s.route!=="/categories"||s.status!=="implemented-ci-passed"||s.ciRun!==50456487264)throw Error("Categories registration mismatch");
  await access("app/categories/page.tsx");
  await access("app/categories/category-grid.tsx");
  await access("app/categories/category-card.tsx");
 }else if(i===34){
  if(s.route!=="/categories/[slug]"||s.status!=="implemented-ci-passed"||s.ciRun!==50458315053)throw Error("Category products registration mismatch");
  await access("app/categories/[slug]/page.tsx");
  await access("app/categories/[slug]/category-products-flow.tsx");
  await access("app/categories/[slug]/product-grid.tsx");
 }else if(i===35){
  if(s.route!=="/brands"||s.status!=="implemented-ci-passed"||s.ciRun!==50458315053)throw Error("Brands registration mismatch");
  await access("app/brands/page.tsx");
  await access("app/brands/brand-card.tsx");
  await access("app/brands/brand-grid.tsx");
 }else if(i===36){
  if(s.route!=="/search/results?q=Adidas#filters"||s.kind!=="sheet"||s.status!=="implemented-ci-passed"||s.ciRun!==50458969104)throw Error("Filter sheet registration mismatch");
  await access("app/search/filter-sheet.tsx");
  await access("app/shared/filter-model.ts");
  for(const path of ["app/search/results/search-results-flow.tsx","app/categories/[slug]/category-products-flow.tsx"]){if(!(await readFile(path,"utf8")).includes("<FilterSheet"))throw Error("Filter integration missing "+path);}
 }else if(i===37){
  if(s.route!=="/search/results?q=Adidas#sort"||s.kind!=="sheet"||s.status!=="implemented-ci-passed"||s.ciRun!==50459958173)throw Error("Sort sheet registration mismatch");
  await access("app/search/sort-sheet.tsx");
  await access("app/shared/sort-model.ts");
  for(const path of ["app/search/results/search-results-flow.tsx","app/categories/[slug]/category-products-flow.tsx"]){if(!(await readFile(path,"utf8")).includes("<SortSheet"))throw Error("Sort integration missing "+path);}
 }else if(i===38){
  if(s.route!=="/new-arrivals"||s.status!=="implemented-ci-passed"||s.ciRun!==50460829394)throw Error("New arrivals registration mismatch");
  for(const path of ["app/new-arrivals/page.tsx","app/new-arrivals/data.ts","app/shared/new-arrivals-model.ts"])await access(path);
  const flow=await readFile("app/new-arrivals/new-arrivals-flow.tsx","utf8");
  for(const component of ["<CatalogProductGrid","<FilterSheet","<SortSheet"])if(!flow.includes(component))throw Error("New arrivals integration missing "+component);
 }else if(i===39){
  if(s.route!=="/recently-viewed"||s.status!=="implemented-ci-passed"||s.ciRun!==50461703467)throw Error("Recently viewed registration mismatch");
  for(const path of ["app/recently-viewed/page.tsx","app/shared/recently-viewed-model.ts","app/shared/use-recently-viewed.ts","app/product/product-view-recorder.tsx"])await access(path);
  const flow=await readFile("app/recently-viewed/recently-viewed-flow.tsx","utf8");
  for(const component of ["<CatalogProductGrid","<FilterSheet","<SortSheet","useRecentlyViewed()"])if(!flow.includes(component))throw Error("Recently viewed integration missing "+component);
  if(!(await readFile("app/product/[id]/page.tsx","utf8")).includes("<ProductViewRecorder"))throw Error("Product recorder missing");
 }else if(i===40){
  if(s.route!=="/product/[id]/gallery"||s.status!=="implemented-ci-passed"||s.ciRun!==50462526725)throw Error("Product gallery registration mismatch");
  for(const path of ["app/product/[id]/gallery/page.tsx","app/product/product-gallery.tsx","app/shared/product-gallery-model.ts","app/product/gallery-entry.tsx"])await access(path);
  if(!(await readFile("app/product/[id]/page.tsx","utf8")).includes("galleryEnabled"))throw Error("Gallery entry missing");
 }else if(i===41){
  if(s.route!=="/product/[id]/gallery#zoom"||s.kind!=="state"||s.status!=="implemented-ci-passed"||s.ciRun!==50463353304)throw Error("Product zoom registration mismatch");
  await access("app/shared/zoom-model.ts");
  await access("app/product/zoom-viewer.tsx");
  const gallery=await readFile("app/product/product-gallery.tsx","utf8");
  if(!gallery.includes("<ZoomViewer")||!gallery.includes("zoomGalleryHref"))throw Error("Zoom integration missing");
 }else if(i===42){
  if(s.route!=="/product/[id]#size-guide"||s.kind!=="sheet"||s.status!=="implemented-ci-passed"||s.ciRun!==50468762450)throw Error("Size guide registration mismatch");
  for(const path of ["app/shared/size-guide-model.ts","app/product/size-guide-data.ts","app/product/size-guide-sheet.tsx"])await access(path);
  const actions=await readFile("app/product/purchase-actions.tsx","utf8");
  if(!actions.includes("<SizeGuideSheet")||!actions.includes("guideRef.current?.open"))throw Error("Size guide integration missing");
 }else if(i===43){
  if(s.route!=="/product/[id]#specifications"||s.kind!=="state"||s.status!=="implemented-ci-passed"||s.ciRun!==50469329446)throw Error("Product specifications registration mismatch");
  for(const path of ["app/shared/specification-model.ts","app/product/specification-data.ts","app/product/specification-list.tsx"])await access(path);
  if(!(await readFile("app/product/product-details.tsx","utf8")).includes("<SpecificationList"))throw Error("Specification integration missing");
 }else if(i===44){
  if(s.route!=="/product/[id]/reviews"||s.kind!=="page"||s.status!=="implemented-ci-passed"||s.ciRun!==50472255571)throw Error("Product reviews registration mismatch");
  for(const path of ["app/product/[id]/reviews/page.tsx","app/shared/product-review-model.ts","app/product/rating-summary.tsx","app/product/review-list.tsx","app/product/product-reviews-entry.tsx"])await access(path);
  const detail=await readFile("app/product/product-details.tsx","utf8");
  if(!detail.includes("<ProductReviewsEntry"))throw Error("Product review integration missing");
 }else if(i===45){
  if(s.route!=="/product/[id]/reviews/[reviewId]"||s.kind!=="page"||s.status!=="implemented-ci-passed"||s.ciRun!==50472774186)throw Error("Review detail registration mismatch");
  for(const path of ["app/product/[id]/reviews/[reviewId]/page.tsx","app/shared/review-detail-model.ts","app/product/review-detail.tsx"])await access(path);
  const page=await readFile("app/product/[id]/reviews/[reviewId]/page.tsx","utf8");
  if(!page.includes("resolveReviewDetail")||page.includes("generateStaticParams"))throw Error("Review detail source integrity mismatch");
 }else if(i===46){
  if(s.route!=="/product/[id]/reviews/[reviewId]/media"||s.kind!=="page"||s.status!=="implemented-ci-passed"||s.ciRun!==50474680921)throw Error("Review media registration mismatch");
  for(const path of ["app/product/[id]/reviews/[reviewId]/media/page.tsx","app/shared/review-media-model.ts","app/product/review-media-viewer.tsx","app/product/review-media-data.ts","app/product/review-media-entry.tsx"])await access(path);
  const page=await readFile("app/product/[id]/reviews/[reviewId]/media/page.tsx","utf8"),data=await readFile("app/product/review-media-data.ts","utf8");
  if(!page.includes("resolveReviewDetail")||page.includes("generateStaticParams")||!data.includes("publishedMedia:readonly ReviewMediaCollection[]=[]"))throw Error("Review media source integrity mismatch");
 }else if(i===47){
  if(s.route!=="/product/[id]#share"||s.kind!=="sheet"||s.status!=="implemented-ci-passed"||s.ciRun!==50475243984)throw Error("Product share registration mismatch");
  for(const path of ["app/shared/share-model.ts","app/product/share-sheet.tsx","app/product/share.css"])await access(path);
  const detail=await readFile("app/product/product-details.tsx","utf8");
  if(!detail.includes("<ShareSheet")||!detail.includes("new URLSearchParams()"))throw Error("Product share integration missing");
 }else if(i===48){
  if(s.route!=="/product/[id]?state=unavailable"||s.kind!=="state"||s.status!=="implemented-ci-passed"||s.ciRun!==50477209306)throw Error("Product unavailable registration mismatch");
  for(const path of ["app/shared/availability-model.ts","app/product/availability-data.ts","app/product/availability-notice.tsx","app/product/availability.css"])await access(path);
  const page=await readFile("app/product/[id]/page.tsx","utf8"),actions=await readFile("app/product/purchase-actions.tsx","utf8");
  if(!page.includes("readAvailability(query.state)")||!actions.includes("canDemoPurchase"))throw Error("Availability integration missing");
 }else if(i===49){
  if(s.route!=="/compare"||s.kind!=="page"||s.status!=="implemented-ci-pending")throw Error("Comparison registration mismatch");
  for(const path of ["app/compare/page.tsx","app/compare/comparison-table.tsx","app/compare/comparison-context.ts","app/shared/comparison-model.ts","app/shared/use-comparison.ts","app/product/comparison-entry.tsx"])await access(path);
  if(!(await readFile("app/product/product-details.tsx","utf8")).includes("<ComparisonEntry"))throw Error("Comparison integration missing");
 }else if(s.status!=="planned")throw Error("Unexpected expansion status "+s.id);
}
if(new Set(entries.slice(0,24).map(s=>s.sourceSha)).size!==23)throw Error("Original uniqueness mismatch");
console.log("Expansion audit: 140 sequential entries, 24 preserved SVG hashes, 025–032 routes, 033 state and 034–036 routes and 037–038 sheets and 039–041 routes and 042 state, 043 sheet and 044 state and 045–047 routes and 048 sheet and 049 state and 050 route present, 90 planned entries");
