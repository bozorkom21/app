"use client";
import {useId,useState} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {productGalleryPath} from "./gallery-context";
import {productReviewsHref} from "../shared/product-review-model";
import {reviewDetailsHref,reviewReturnFilter} from "../shared/review-detail-model";
import {ShopIcon} from "../home/components/shop-icons";
import {filterProductReviews,readReviewFilter,reviewFilterOptions,type ProductReviewRecord,type ReviewFilter} from "../shared/product-review-model";
export function ReviewList({records,productId}:{records:readonly ProductReviewRecord[];productId:string}){
 const params=useSearchParams(),options=reviewFilterOptions(records),initial=reviewReturnFilter(params.get("rating"),options),href=productReviewsHref(productGalleryPath(productId,"details",params));
 return <ReviewListContent key={productId+":"+initial} records={records} initial={initial} href={href}/>;
}
function ReviewListContent({records,initial,href}:{records:readonly ProductReviewRecord[];initial:ReviewFilter;href:string}){
 const [filter,setFilter]=useState<ReviewFilter>(initial);
 const id=useId(),selected=readReviewFilter(filter,records),options=reviewFilterOptions(records),visible=filterProductReviews(records,selected);
 return <section className="product-review-list" aria-labelledby="product-review-list-heading">
  <h2 id="product-review-list-heading">Review texts</h2>
  <p className="product-review-count" role="status">{visible.length} available {visible.length===1?"text":"texts"}{selected!=="all"?" of "+records.length:""}</p>
  {options.length>0&&<div className="product-review-filter"><label htmlFor={id}>Filter available texts by rating</label><select id={id} value={selected} onChange={e=>setFilter(readReviewFilter(e.target.value==="all"?"all":Number(e.target.value),records))}><option value="all">All ({records.length})</option>{options.map(value=><option key={value} value={value}>{value} {value===1?"star":"stars"} ({filterProductReviews(records,value).length})</option>)}</select></div>}
  {visible.length?<ul className="product-review-records">{visible.map(record=><li key={record.id}><p className="product-review-record-rating">{record.rating===null?"Rating not supplied":record.rating+" / 5"}</p><p className="product-review-text">{record.text}</p><p className="product-review-note">Text from the supplied design. Not a verified purchase.</p><Link className="review-detail-return" href={reviewDetailsHref(href,record,selected,options)} aria-label="Read review details">Read review details<ShopIcon name="chevron" size={12}/></Link></li>)}</ul>:<div className="product-review-empty"><ShopIcon name="message" size={36}/><h3>{records.length?"No matching review texts":"No published review texts supplied"}</h3><p>{records.length?"Choose another rating to see available texts.":"The available source material does not include published individual reviews for this product."}</p>{records.length>0&&<button type="button" onClick={()=>setFilter("all")}>Clear filter</button>}</div>}
 </section>;
}
