"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {ShopIcon} from "../home/components/shop-icons";
import {productGalleryPath} from "./gallery-context";
import {productReviewsHref,type ProductReviewRecord,type PublishedRating} from "../shared/product-review-model";
import {reviewDetailsHref,reviewReturnFilter} from "../shared/review-detail-model";
import {reviewMediaHref,type ReviewMediaState} from "../shared/review-media-model";
export function ReviewMediaEntry({record,media,ratings}:{record:ProductReviewRecord;media:ReviewMediaState;ratings:readonly PublishedRating[]}){
 const params=useSearchParams();
 if(media.status!=="available")return null;
 const base=productReviewsHref(productGalleryPath(record.productId,"details",params));
 const detailHref=reviewDetailsHref(base,record,reviewReturnFilter(params.get("rating"),ratings),ratings);
 const href=reviewMediaHref(detailHref,record.productId,record.id,media);
 if(href===detailHref||href==="/explore")return null;
 return <Link className="review-detail-return" href={href}><ShopIcon name="search" size={18}/>View review photos ({media.photos.length})<ShopIcon name="chevron" size={12}/></Link>;
}
