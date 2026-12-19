"use client";
import {useId,useState} from "react";
import {ShopIcon} from "../home/components/shop-icons";
import {filterProductReviews,readReviewFilter,reviewFilterOptions,type ProductReviewRecord,type ReviewFilter} from "../shared/product-review-model";
export function ReviewList({records}:{records:readonly ProductReviewRecord[]}){
 const [filter,setFilter]=useState<ReviewFilter>("all");
 const id=useId(),selected=readReviewFilter(filter,records),options=reviewFilterOptions(records),visible=filterProductReviews(records,selected);
 return <section className="product-review-list" aria-labelledby="product-review-list-heading">
  <h2 id="product-review-list-heading">Review texts</h2>
  <p className="product-review-count" role="status">{visible.length} available {visible.length===1?"text":"texts"}{selected!=="all"?" of "+records.length:""}</p>
  {options.length>0&&<div className="product-review-filter"><label htmlFor={id}>Filter available texts by rating</label><select id={id} value={selected} onChange={e=>setFilter(readReviewFilter(e.target.value==="all"?"all":Number(e.target.value),records))}><option value="all">All ({records.length})</option>{options.map(value=><option key={value} value={value}>{value} {value===1?"star":"stars"} ({filterProductReviews(records,value).length})</option>)}</select></div>}
  {visible.length?<ul className="product-review-records">{visible.map(record=><li key={record.id}><p className="product-review-record-rating">{record.rating===null?"Rating not supplied":record.rating+" / 5"}</p><p className="product-review-text">{record.text}</p><p className="product-review-note">Text from the supplied design. Not a verified purchase.</p></li>)}</ul>:<div className="product-review-empty"><ShopIcon name="message" size={36}/><h3>{records.length?"No matching review texts":"No published review texts supplied"}</h3><p>{records.length?"Choose another rating to see available texts.":"The available source material does not include published individual reviews for this product."}</p>{records.length>0&&<button type="button" onClick={()=>setFilter("all")}>Clear filter</button>}</div>}
 </section>;
}
