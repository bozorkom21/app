"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {ShopIcon} from "../home/components/shop-icons";
import {productGalleryPath} from "./gallery-context";
import {productReviewsHref,type RatingAggregate} from "../shared/product-review-model";
export function ProductReviewsEntry({id,aggregate}:{id:string;aggregate:RatingAggregate|null}){
 const params=useSearchParams(),href=productReviewsHref(productGalleryPath(id,"details",params));
 return aggregate?<Link className="product-review-rating-link" href={href} aria-label={"View product reviews, demo rating "+aggregate.rating+" out of 5, "+aggregate.count+" reviews shown in source"}><span className="product-review-star" aria-hidden="true">★</span> {aggregate.rating.toFixed(1)} ({aggregate.count} Reviews)<ShopIcon name="chevron" size={12}/></Link>:<Link className="product-reviews-entry" href={href}><ShopIcon name="message" size={18}/>View product reviews<ShopIcon name="chevron" size={12}/></Link>;
}
