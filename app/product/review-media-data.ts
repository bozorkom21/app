import {resolveReviewMedia,type ReviewMediaCollection} from "../shared/review-media-model";
import type {ReviewDetailState} from "../shared/review-detail-model";

// No published individual reviews or approved published review images were supplied.
// Add Review's sample-photo and court-thumb belong to its draft, not this registry.
// Future entries require source-backed review ownership and generated published-* review assets.
const publishedMedia:readonly ReviewMediaCollection[]=[];
export function productReviewMedia(productId:string,reviewId:string,detail:ReviewDetailState){
 return resolveReviewMedia(productId,reviewId,detail,publishedMedia);
}
