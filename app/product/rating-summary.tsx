import type {RatingAggregate} from "../shared/product-review-model";
export function RatingSummary({aggregate,availableTextCount=0}:{aggregate:RatingAggregate|null;availableTextCount?:number}){
 return <section className="product-rating-summary" aria-labelledby="product-rating-heading">
  <h2 id="product-rating-heading">Rating summary</h2>
  {aggregate?<><div className="product-rating-score"><span className="product-review-star" aria-hidden="true">★</span><strong>{aggregate.rating.toFixed(1)}</strong><span> / 5</span></div>
   <p className="product-rating-count">{aggregate.count} reviews shown in the original design</p>
   <p className="product-review-note">Demo aggregate only. {availableTextCount===0?"Individual review texts and the rating distribution were not supplied.":"The rating distribution was not supplied; available texts are shown separately."} Not verified live customer data.</p>
  </>:<><p className="product-rating-unknown">Rating not supplied</p><p className="product-review-note">The supplied designs do not confirm an aggregate rating or review count for this product.</p></>}
 </section>;
}
