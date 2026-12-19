"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {DetailIcon} from "./icons";
import {productGalleryPath} from "./gallery-context";
import {productReviewsHref,type PublishedRating} from "../shared/product-review-model";
import {reviewListReturnHref} from "../shared/review-detail-model";
import {parseSearchOrigin,readSearchQuery,productSearchBack} from "../shared/search-model";
import {productCategoryBack,type CategoryId} from "../shared/category-model";
import {productBrandBack} from "../shared/brand-model";
import {withFilterToken} from "../shared/filter-model";
import {withSortMode} from "../shared/sort-model";
import {productArrivalsBack} from "../shared/new-arrivals-model";
import {productViewedBack} from "../shared/recently-viewed-model";

export function DefaultProductBack(){
 return <Link href="/explore" aria-label="Back to Explore" className="detail-header-button"><DetailIcon name="back"/></Link>;
}
export function ProductBackLink({categoryIds=[],brandId="",arrivalMember=false,returnToProductId,returnToReviewsId,reviewRatings=[],reviewTextLink=false}:{categoryIds?:readonly CategoryId[];brandId?:string;arrivalMember?:boolean;returnToProductId?:string;returnToReviewsId?:string;reviewRatings?:readonly PublishedRating[];reviewTextLink?:boolean}){
 const params=useSearchParams();
 if(returnToReviewsId){const href=reviewListReturnHref(productReviewsHref(productGalleryPath(returnToReviewsId,"details",params)),params.get("rating"),reviewRatings);return <Link href={href} aria-label="Back to product reviews" className={reviewTextLink?"review-detail-return":"detail-header-button"}><DetailIcon name="back"/>{reviewTextLink?"Back to product reviews":null}</Link>;}
 if(returnToProductId)return <Link href={productGalleryPath(returnToProductId,"details",params)} aria-label="Back to product details" className="detail-header-button"><DetailIcon name="back"/></Link>;
 const back=productViewedBack(params.get("via"),parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")))??productArrivalsBack(params.get("via"),arrivalMember,parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")))??productBrandBack(params.get("via"),params.get("brand"),brandId,parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")),readSearchQuery(params.get("bq")))??productCategoryBack(params.get("via"),params.get("category"),parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")),readSearchQuery(params.get("cq")),categoryIds)??productSearchBack(params.get("via"),params.get("q"),params.get("from"));
 return back?<Link href={withSortMode(withFilterToken(back.href,params.get("f")),params.get("sort"))} aria-label={back.label} className="detail-header-button"><DetailIcon name="back"/></Link>:<DefaultProductBack/>;
}
