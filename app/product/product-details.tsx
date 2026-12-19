import Link from "next/link";
import {Suspense} from "react";
import {DefaultProductBack,ProductBackLink} from "./product-back-link";
import {GalleryEntry} from "./gallery-entry";
import {ShareSheet} from "./share-sheet";
import {AvailabilityNotice} from "./availability-notice";
import {ComparisonEntry} from "./comparison-entry";
import type {AvailabilityState} from "../shared/availability-model";
import {productGalleryPath} from "./gallery-context";
import {galleryImages} from "../shared/product-gallery-model";
import {ProductReviewsEntry} from "./product-reviews-entry";
import {productReviewEvidence} from "./product-review-data";
import {arrivalProducts} from "../new-arrivals/data";
import {categoryGroups} from "../shared/category-model";
import type {Product} from "../home/data";
import {ShopImage} from "../home/components/shop-image";
import {PurchaseActions} from "./purchase-actions";
import {productSizeGuide} from "./size-guide-data";
import {SpecificationList} from "./specification-list";
import {productSpecification} from "./specification-data";
import {DetailIcon} from "./icons";
import {ShopIcon} from "../home/components/shop-icons";
import {DetailFavorite,DetailRecommendations} from "./favorite-controls";
import {courtId,productTitle,sampleDescription} from "./data";

export function ProductDetails({product,recommendations,initialCartOpen=false,galleryEnabled=false,sizeGuideEnabled=false,specificationsEnabled=false,reviewsEnabled=false,shareEnabled=false,availability="standard",alternatives=[],comparisonEnabled=false}:{product:Product;recommendations:readonly Product[];initialCartOpen?:boolean;galleryEnabled?:boolean;sizeGuideEnabled?:boolean;specificationsEnabled?:boolean;reviewsEnabled?:boolean;shareEnabled?:boolean;availability?:AvailabilityState;alternatives?:readonly Product[];comparisonEnabled?:boolean}){
 const isOriginal=product.id===courtId,unavailable=availability==="unavailable";
 const title=productTitle(product),aggregate=productReviewEvidence(product.id).aggregate;
 return <div className="shop-screen detail-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="detail-header px-4">
   <Suspense fallback={<DefaultProductBack/>}><ProductBackLink categoryIds={categoryGroups([{...product,name:productTitle(product)}]).map(c=>c.id)} brandId={product.brandId} arrivalMember={arrivalProducts.some(p=>p.id===product.id)}/></Suspense>
   <span>Detail Product</span>
   {shareEnabled?<ShareSheet key={product.id} id={product.id} title={title} canonicalPath={productGalleryPath(product.id,"details",new URLSearchParams())} photo={galleryImages(product,courtId,title)[0]}/>:<button type="button" className="detail-header-button" aria-label="More actions, not available yet" disabled><DetailIcon name="more"/></button>}
  </header>
  <main className="flex-1">
   {isOriginal?<section className="detail-gallery" aria-label="One supplied product photograph">
    <div className="detail-gallery-row">
     <div className="detail-gallery-side" aria-hidden="true"/>
     <div className="detail-hero">
      <div className="detail-hero-art"><ShopImage group="product" name="court-hero" width={308} height={132} variants={[308,616,924]} sizes="(max-width:360px) 245px, 308px" alt={title} className="detail-shoe" priority/></div>
      <div className="detail-shadow" aria-hidden="true"/><div className="detail-orbit" aria-hidden="true"/>
      <button type="button" disabled className="detail-rotate" aria-label="360 degree viewer not supplied"><DetailIcon name="rotate" size={16}/></button>
     </div>
     <div className="detail-gallery-side" aria-hidden="true"/>
    </div>
    <div className="detail-dots" aria-hidden="true"><span/><span/><span/></div>
    <p className="sr-only">Only the central photograph is available; additional angles and 360 degree viewing are not implemented.</p>
   </section>:<section className="detail-gallery detail-single px-4" aria-label="Available catalog photograph"><ShopImage group={product.assetGroup} name={"product-"+product.asset} width={172} height={164} variants={[172,344,516]} sizes="(max-width:430px) calc(100vw - 32px), 398px" alt={title} className="detail-single-image" priority/></section>}
   {galleryEnabled&&<div className="px-4"><Suspense fallback={<span className="detail-gallery-entry">View photo gallery</span>}><GalleryEntry id={product.id}/></Suspense></div>}
   <section className="detail-info px-4" aria-labelledby="product-title">
    <div className="detail-info-top"><div><p className="detail-brand">{product.brand}</p><h1 id="product-title">{title}</h1><p className="detail-price">{product.price}</p></div><DetailFavorite product={product}/></div>
    {isOriginal&&<div className="detail-stats">{!unavailable&&<><span>5 Pair Left</span><span>Sold 50</span></>}<span className="detail-review">{reviewsEnabled&&aggregate?<Suspense fallback={<span>Rating: {aggregate.rating.toFixed(1)} ({aggregate.count} Reviews)</span>}><ProductReviewsEntry id={product.id} aggregate={aggregate}/></Suspense>:aggregate?<><span aria-hidden="true">★</span> {aggregate.rating.toFixed(1)} ({aggregate.count} Reviews)</>:null}</span></div>}
    {isOriginal&&<Link href="/review" className="inline-flex min-h-11 items-center gap-1 text-sm text-[#117a42] underline">Try review demo <ShopIcon name="chevron" size={10}/></Link>}
    {reviewsEnabled&&!aggregate&&<Suspense fallback={<span className="product-reviews-entry">View product reviews</span>}><ProductReviewsEntry id={product.id} aggregate={null}/></Suspense>}
    <p className="detail-note">Demo product · price{isOriginal?(unavailable?", ratings":", stock and ratings"):""} from the supplied design.</p>
   </section>
   {comparisonEnabled&&<Suspense fallback={<p className="px-4" role="status">Loading comparison…</p>}><ComparisonEntry id={product.id}/></Suspense>}
   {isOriginal&&<section className="detail-seller mx-4" aria-label="Store card from original design">
     <ShopImage name="brand-1" width={48} height={48} variants={[60,120,180]} sizes="48px" className="detail-store-logo"/>
     <div className="detail-seller-copy"><h2>Nike Official Store</h2><p><span className="detail-star" aria-hidden="true">★</span> 4.9 <span className="seller-separator"/>7932 sold</p></div>
     <button type="button" className="detail-visit" disabled aria-label="Visit store unavailable: source seller conflicts with product brand">Visit store</button>
   </section>}
   {product.brandId==="adidas"&&<p className="detail-source-note px-4">{isOriginal?"Original seller label conflicts with the Adidas product. ":""}<Link href="/store">Open Adidas store demo</Link></p>}
   <section className="detail-description px-4" aria-labelledby="description-title"><h2 id="description-title">Description</h2>
    {isOriginal?<><p className="detail-placeholder-label">Placeholder text from the original design</p><p>{sampleDescription}</p></>:<p>No detailed description or specifications were provided for this product.</p>}
   </section>
   {specificationsEnabled&&<SpecificationList specification={productSpecification(product)}/>}
   {unavailable&&<Suspense fallback={<p className="px-4" role="status">Loading related catalog products…</p>}><AvailabilityNotice alternatives={alternatives}/></Suspense>}
   {!unavailable&&recommendations.length>0&&<section className="detail-recommendations px-4" aria-labelledby="recommendations-title"><h2 id="recommendations-title">You might like this</h2><DetailRecommendations products={recommendations}/></section>}
  </main>
  <PurchaseActions key={product.id+":"+availability} product={product} availability={availability} initialOpen={initialCartOpen} sizeGuide={sizeGuideEnabled?productSizeGuide(product.id):undefined} title={title}/>
 </div>;
}
