import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {notFound} from "next/navigation";
import {courtId,getProduct,productTitle} from "../../../data";
import {productReviewEvidence} from "../../../product-review-data";
import {ReviewDetail} from "../../../review-detail";
import {ReviewMediaEntry} from "../../../review-media-entry";
import {productReviewMedia} from "../../../review-media-data";
import {RatingSummary} from "../../../rating-summary";
import {ProductBackLink} from "../../../product-back-link";
import {resolveReviewDetail} from "../../../../shared/review-detail-model";
import {reviewFilterOptions} from "../../../../shared/product-review-model";
import {galleryImages} from "../../../../shared/product-gallery-model";
import {ShopImage} from "../../../../home/components/shop-image";
import "../../../../home/home.css";
import "../../../product.css";
import "../../../product-reviews.css";
import "../../../review-detail.css";

export const metadata:Metadata={title:"Review Details | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
type Params=Promise<{id:string;reviewId:string}>;
// No review static parameters exist. Cache Components resolves actual request params behind Suspense.
export default function ReviewDetailsPage({params}:{params:Params}){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4" role="status">Loading review details…</main>}><ReviewDetailsContent params={params}/></Suspense>;
}
async function ReviewDetailsContent({params}:{params:Params}){
 const {id,reviewId}=await params,product=getProduct(id);
 if(!product)notFound();
 const title=productTitle(product),evidence=productReviewEvidence(product.id),detail=resolveReviewDetail(product.id,reviewId,evidence);
 const photo=galleryImages(product,courtId,title)[0],ratings=reviewFilterOptions(evidence.records);
 return <div className="shop-screen product-reviews-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="detail-header product-reviews-header px-4"><ProductBackLink returnToReviewsId={product.id} reviewRatings={ratings}/><h1>Review Details</h1><span className="detail-header-button" aria-hidden="true"/></header>
  <main className="product-reviews-main flex-1 px-4">
   <section className="product-reviews-product" aria-label="Reviewed product">
    {photo&&<ShopImage group={photo.group} name={photo.name} width={photo.width} height={photo.height} variants={photo.variants} sizes="88px" alt="" className="product-reviews-photo"/>}
    <div><p className="product-review-note">{product.brand}</p><h2>{title}</h2></div>
   </section>
   <ReviewDetail detail={detail} mediaEntry={detail.status==="available"?<ReviewMediaEntry record={detail.record} media={productReviewMedia(product.id,reviewId,detail)} ratings={ratings}/>:null}/>
   <ProductBackLink returnToReviewsId={product.id} reviewRatings={ratings} reviewTextLink/>
   <RatingSummary aggregate={evidence.aggregate} availableTextCount={evidence.records.length}/>
   <p className="product-review-note product-review-endnote">Product-level rating information is separate from individual review details.</p>
  </main>
 </div>;
}
