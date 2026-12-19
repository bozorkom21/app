import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {notFound} from "next/navigation";
import {catalog,courtId,getProduct,productTitle} from "../../data";
import {ProductBackLink} from "../../product-back-link";
import {RatingSummary} from "../../rating-summary";
import {ReviewList} from "../../review-list";
import {productReviewEvidence} from "../../product-review-data";
import {galleryImages} from "../../../shared/product-gallery-model";
import {ShopImage} from "../../../home/components/shop-image";
import "../../../home/home.css";
import "../../product.css";
import "../../product-reviews.css";
import "../../review-detail.css";

export const viewport:Viewport={themeColor:"#FFFFFF"};
export function generateStaticParams(){return catalog.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
 const product=getProduct((await params).id);
 return {title:product?productTitle(product)+" Reviews | DROPS":"Product Reviews | DROPS"};
}
export default async function ProductReviewsPage({params}:{params:Promise<{id:string}>}){
 const product=getProduct((await params).id);if(!product)notFound();
 const title=productTitle(product),evidence=productReviewEvidence(product.id),photo=galleryImages(product,courtId,title)[0];
 return <div className="shop-screen product-reviews-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="detail-header product-reviews-header px-4"><Suspense fallback={<span className="detail-header-button" aria-hidden="true"/>}><ProductBackLink returnToProductId={product.id}/></Suspense><h1>Product Reviews</h1><span className="detail-header-button" aria-hidden="true"/></header>
  <main className="product-reviews-main flex-1 px-4">
   <section className="product-reviews-product" aria-label="Reviewed product">
    {photo&&<ShopImage group={photo.group} name={photo.name} width={photo.width} height={photo.height} variants={photo.variants} sizes="88px" alt="" className="product-reviews-photo"/>}
    <div><p className="product-review-note">{product.brand}</p><h2>{title}</h2></div>
   </section>
   <RatingSummary aggregate={evidence.aggregate} availableTextCount={evidence.records.length}/>
   <Suspense fallback={<p role="status">Loading review texts…</p>}><ReviewList key={product.id} records={evidence.records} productId={product.id}/></Suspense>
   <p className="product-review-note product-review-endnote">The displayed aggregate and available text count are separate. Local Add Review drafts are never published or included here.</p>
  </main>
 </div>;
}
