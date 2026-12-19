import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {notFound} from "next/navigation";
import {getProduct,productTitle} from "../../../../data";
import {productReviewEvidence} from "../../../../product-review-data";
import {productReviewMedia} from "../../../../review-media-data";
import {ReviewMediaViewer} from "../../../../review-media-viewer";
import {ProductBackLink} from "../../../../product-back-link";
import {resolveReviewDetail} from "../../../../../shared/review-detail-model";
import {reviewFilterOptions} from "../../../../../shared/product-review-model";
import "../../../../../home/home.css";
import "../../../../product.css";
import "../../../../product-reviews.css";
import "../../../../review-detail.css";
import "../../../../gallery.css";
import "../../../../review-media.css";

export const metadata:Metadata={title:"Review Media | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
type Params=Promise<{id:string;reviewId:string}>;
export default function ReviewMediaPage({params}:{params:Params}){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4" role="status">Loading review media…</main>}><ReviewMediaContent params={params}/></Suspense>;
}
async function ReviewMediaContent({params}:{params:Params}){
 const {id,reviewId}=await params,product=getProduct(id);
 if(!product)notFound();
 const evidence=productReviewEvidence(product.id),detail=resolveReviewDetail(product.id,reviewId,evidence),media=productReviewMedia(product.id,reviewId,detail);
 const ratings=reviewFilterOptions(evidence.records),record=detail.status==="available"?detail.record:undefined;
 return <div className="shop-screen product-reviews-screen review-media-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="detail-header product-reviews-header px-4"><ProductBackLink returnToReviewsId={product.id} returnToReview={record} reviewRatings={ratings}/><h1>Review Media</h1><span className="detail-header-button" aria-hidden="true"/></header>
  <main className="product-reviews-main flex-1 px-4">
   <section aria-label="Reviewed product"><p className="product-review-note">{product.brand}</p><h2 className="review-media-product-title">{productTitle(product)}</h2></section>
   <ReviewMediaViewer key={product.id+":"+reviewId} media={media}/>
   <ProductBackLink returnToReviewsId={product.id} returnToReview={record} reviewRatings={ratings} reviewTextLink/>
   {record&&<ProductBackLink returnToReviewsId={product.id} reviewRatings={ratings} reviewTextLink/>}
   <p className="product-review-note product-review-endnote">Review photographs are independent of the product gallery and the Add Review form.</p>
  </main>
 </div>;
}
