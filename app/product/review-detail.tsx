import type {ReactNode} from "react";
import {ShopIcon} from "../home/components/shop-icons";
import type {ReviewDetailState} from "../shared/review-detail-model";
export function ReviewDetail({detail,mediaEntry}:{detail:ReviewDetailState;mediaEntry?:ReactNode}){
 if(detail.status!=="available")return <section className="product-review-empty review-detail-empty" aria-labelledby="review-detail-heading">
  <ShopIcon name="message" size={36}/>
  <h2 id="review-detail-heading">Review unavailable</h2>
  <p>{detail.status==="empty"?"No published individual reviews were supplied for this product.":"This review is not available for this product."}</p>
  <p>Return to Product Reviews to see the available source information.</p>
 </section>;
 const {record}=detail;
 return <article className="review-detail-record" aria-labelledby="review-detail-heading">
  <h2 id="review-detail-heading">Review text</h2>
  <p className="product-review-record-rating">{record.rating===null?"Rating not supplied":<><span className="product-review-star" aria-hidden="true">★</span> {record.rating} / 5</>}</p>
  <p className="product-review-text">{record.text}</p>
  <p className="product-review-note">Published text from the supplied design. Purchase verification is not supplied.</p>
  <dl className="review-detail-unknown"><div><dt>Reviewer</dt><dd>Not supplied</dd></div><div><dt>Date</dt><dd>Not supplied</dd></div></dl>
  {mediaEntry}
 </article>;
}
