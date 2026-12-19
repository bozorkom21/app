import {courtId} from "./data";
import {originalProductReviews} from "../shared/product-review-model";
export function productReviewEvidence(productId:string){
 return originalProductReviews(productId,courtId);
}
