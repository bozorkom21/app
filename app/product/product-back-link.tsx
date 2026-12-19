"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {DetailIcon} from "./icons";
import {productGalleryPath} from "./gallery-context";
import {comparisonBackHref} from "../compare/comparison-context";
import {searchCatalog} from "../search/data";
import {productReviewsHref,type PublishedRating,type ProductReviewRecord} from "../shared/product-review-model";
import {reviewListReturnHref,reviewDetailsHref,reviewReturnFilter} from "../shared/review-detail-model";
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
export function ProductBackLink({categoryIds=[],brandId="",arrivalMember=false,returnToProductId,returnToReviewsId,returnToReview,reviewRatings=[],reviewTextLink=false}:{categoryIds?:readonly CategoryId[];brandId?:string;arrivalMember?:boolean;returnToProductId?:string;returnToReviewsId?:string;returnToReview?:ProductReviewRecord;reviewRatings?:readonly PublishedRating[];reviewTextLink?:boolean}){
 const params=useSearchParams();
 if(returnToReviewsId){const href=reviewListReturnHref(productReviewsHref(productGalleryPath(returnToReviewsId,"details",params)),params.get("rating"),reviewRatings);const detailHref=returnToReview?reviewDetailsHref(href,returnToReview,reviewReturnFilter(params.get("rating"),reviewRatings),reviewRatings):href;const label=detailHref!==href?"Back to review details":"Back to product reviews";return <Link href={detailHref} aria-label={label} className={reviewTextLink?"review-detail-return":"detail-header-button"}><DetailIcon name="back"/>{reviewTextLink?label:null}</Link>;}
 if(returnToProductId)return <Link href={productGalleryPath(returnToProductId,"details",params)} aria-label="Back to product details" className="detail-header-button"><DetailIcon name="back"/></Link>;
 if(params.get("via")==="compare")return <Link href={comparisonBackHref(params,searchCatalog.map(p=>p.id))} aria-label="Back to comparison" className="detail-header-button"><DetailIcon name="back"/></Link>;
 const back=productViewedBack(params.get("via"),parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")))??productArrivalsBack(params.get("via"),arrivalMember,parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")))??productBrandBack(params.get("via"),params.get("brand"),brandId,parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")),readSearchQuery(params.get("bq")))??productCategoryBack(params.get("via"),params.get("category"),parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")),readSearchQuery(params.get("cq")),categoryIds)??productSearchBack(params.get("via"),params.get("q"),params.get("from"));
 return back?<Link href={withSortMode(withFilterToken(back.href,params.get("f")),params.get("sort"))} aria-label={back.label} className="detail-header-button"><DetailIcon name="back"/></Link>:<DefaultProductBack/>;
}
