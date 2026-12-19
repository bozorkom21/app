// Aggregate labels from original design and published review texts are independent evidence.
import type {ReviewRating} from "./review-model";
export type PublishedRating=Exclude<ReviewRating,0>;
export type RatingAggregate={productId:string;rating:number;count:number;source:"original-product-design"};
export type ProductReviewRecord={id:string;productId:string;text:string;rating:PublishedRating|null;source:"published-design"};
export type ProductReviewEvidence={productId:string;aggregate:RatingAggregate|null;records:ProductReviewRecord[]};
export type ReviewFilter="all"|PublishedRating;
function isRating(value:unknown):value is PublishedRating{
 return typeof value==="number"&&Number.isInteger(value)&&value>=1&&value<=5;
}
export function buildProductReviewEvidence(productId:string,aggregate:RatingAggregate|null,records:readonly ProductReviewRecord[]):ProductReviewEvidence{
 const summary=aggregate&&aggregate.productId===productId&&aggregate.source==="original-product-design"&&Number.isFinite(aggregate.rating)&&aggregate.rating>0&&aggregate.rating<=5&&Number.isSafeInteger(aggregate.count)&&aggregate.count>0?{...aggregate}:null;
 const seen=new Set<string>();
 const available=records.flatMap(record=>{
  if(record.productId!==productId||record.source!=="published-design"||!(/^[a-z0-9][a-z0-9-]{0,79}$/).test(record.id)||seen.has(record.id)||typeof record.text!=="string"||!record.text.trim())return [];
  if(record.rating!==null&&!isRating(record.rating))return [];
  seen.add(record.id);
  return [{...record,text:record.text.trim()}];
 });
 return {productId,aggregate:summary,records:available};
}
// The only supplied aggregate belongs to Courtblock. Add Review is a fictional local draft,
// not evidence of publication; no published review texts were supplied for any product.
export function originalProductReviews(productId:string,courtId:string){
 const aggregate:RatingAggregate|null=productId===courtId?{productId,rating:4.7,count:69,source:"original-product-design"}:null;
 return buildProductReviewEvidence(productId,aggregate,[]);
}
export function reviewFilterOptions(records:readonly ProductReviewRecord[]):PublishedRating[]{
 return [...new Set(records.map(r=>r.rating).filter(isRating))].sort((a,b)=>b-a);
}
export function readReviewFilter(value:unknown,records:readonly ProductReviewRecord[]):ReviewFilter{
 return isRating(value)&&reviewFilterOptions(records).includes(value)?value:"all";
}
export function filterProductReviews(records:readonly ProductReviewRecord[],filter:ReviewFilter):ProductReviewRecord[]{
 return filter==="all"?[...records]:records.filter(r=>r.rating===filter);
}
export function productReviewsHref(detailHref:string){
 // Accept only the canonical internal details path produced by GalleryContext.
 const [path,query=""]=detailHref.split("?");
 if(!/^\/product\/[a-z0-9][a-z0-9-]{0,79}$/.test(path)||detailHref.includes("#"))return "/explore";
 return path+"/reviews"+(query?"?"+query:"");
}
