// An individual review must be independently documented and belong to this product.
import type {ProductReviewEvidence,ProductReviewRecord,PublishedRating,ReviewFilter} from "./product-review-model";
export type ReviewDetailState={status:"available";record:ProductReviewRecord}|{status:"empty"|"unavailable"};
export function validReviewId(value:unknown):value is string{
 return typeof value==="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
}
export function resolveReviewDetail(productId:string,reviewId:unknown,evidence:ProductReviewEvidence):ReviewDetailState{
 if(!validReviewId(productId)||!validReviewId(reviewId)||evidence.productId!==productId)return {status:"unavailable"};
 const records=evidence.records.filter(r=>r.productId===productId&&r.source==="published-design"&&validReviewId(r.id)&&typeof r.text==="string"&&!!r.text.trim()&&(r.rating===null||Number.isInteger(r.rating)&&r.rating>=1&&r.rating<=5));
 if(!records.length)return {status:"empty"};
 const matches=records.filter(r=>r.id===reviewId);
 return matches.length===1?{status:"available",record:{...matches[0]}}:{status:"unavailable"};
}
export function reviewReturnFilter(raw:unknown,ratings:readonly PublishedRating[]):ReviewFilter{
 if(typeof raw!=="string"||!(/^[1-5]$/).test(raw))return "all";
 const rating=Number(raw) as PublishedRating;
 return ratings.includes(rating)?rating:"all";
}
// Input is an internal reviews URL built from the existing validated GalleryContext.
export function reviewDetailsHref(reviewsHref:string,record:ProductReviewRecord,filter:ReviewFilter,ratings:readonly PublishedRating[]){
 const [path,query=""]=reviewsHref.split("?");
 if(!/^\/product\/[a-z0-9][a-z0-9-]{0,79}\/reviews$/.test(path)||reviewsHref.includes("#"))return "/explore";
 if(!validReviewId(record.id)||record.source!=="published-design"||path!=="/product/"+record.productId+"/reviews")return reviewsHref;
 const params=new URLSearchParams(query);params.delete("rating");
 const safe=reviewReturnFilter(String(filter),ratings);if(safe!=="all")params.set("rating",String(safe));
 const qs=params.toString();return path+"/"+record.id+(qs?"?"+qs:"");
}
export function reviewListReturnHref(reviewsHref:string,raw:unknown,ratings:readonly PublishedRating[]){
 const [path,query=""]=reviewsHref.split("?");
 if(!/^\/product\/[a-z0-9][a-z0-9-]{0,79}\/reviews$/.test(path)||reviewsHref.includes("#"))return "/explore";
 const params=new URLSearchParams(query);params.delete("rating");
 const safe=reviewReturnFilter(raw,ratings);if(safe!=="all")params.set("rating",String(safe));
 const qs=params.toString();return path+(qs?"?"+qs:"");
}
