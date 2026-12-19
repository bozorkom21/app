// Local-only review draft. No verified order, publication or account data.
export const REVIEW_TAGS=["Comfortable","As pictured","Very satisfied","Good","No scratches","Perfect","No defects","Recommended","Good quality"] as const;
export type ReviewTag=typeof REVIEW_TAGS[number];
export type ReviewRating=0|1|2|3|4|5;
export const REVIEW_TEXT_LIMIT=1000;
export const REVIEW_MEDIA_LIMIT=3;
export const REVIEW_MEDIA_BYTES=5*1024*1024;
export const REVIEW_MEDIA_TYPES=["image/jpeg","image/png","image/webp"] as const;
export type ReviewMediaType=typeof REVIEW_MEDIA_TYPES[number];
export const ORIGINAL_REVIEW={rating:5 as ReviewRating,tags:["Comfortable","Very satisfied","Perfect","Recommended","Good quality"] as readonly ReviewTag[],feedback:"The shoes are very comfortable to wear all day long! The materials are high quality and the stitching is neat. The color also matches the photo in the store, very satisfied!"};
export type ReviewDraft={rating:ReviewRating;tags:readonly ReviewTag[];feedback:string};
export function toggleReviewTag(tags:readonly ReviewTag[],tag:ReviewTag):readonly ReviewTag[]{
 if(!REVIEW_TAGS.includes(tag))return tags;
 return tags.includes(tag)?tags.filter(t=>t!==tag):[...tags,tag];
}
export function validateReview(draft:ReviewDraft):string|null{
 if(!Number.isInteger(draft.rating)||draft.rating<1||draft.rating>5)return "Choose a product quality rating from 1 to 5.";
 if(draft.feedback.length>REVIEW_TEXT_LIMIT)return "Feedback is too long.";
 if(new Set(draft.tags).size!==draft.tags.length||draft.tags.some(t=>!REVIEW_TAGS.includes(t)))return "Choose only the available feedback tags.";
 return null;
}
export function validateReviewMedia(type:string,size:number,count:number):string|null{
 if(count>=REVIEW_MEDIA_LIMIT)return "Maximum 3 photos in this demo.";
 if(!REVIEW_MEDIA_TYPES.includes(type as ReviewMediaType))return "Choose a JPEG, PNG or WebP photo.";
 if(!Number.isSafeInteger(size)||size<1||size>REVIEW_MEDIA_BYTES)return "Each photo must be between 1 byte and 5 MB.";
 return null;
}
export function matchesReviewMediaSignature(type:string,bytes:Uint8Array):boolean{
 const match=(at:number,values:number[])=>values.every((v,i)=>bytes[at+i]===v);
 if(type==="image/jpeg")return match(0,[255,216,255]);
 if(type==="image/png")return match(0,[137,80,78,71,13,10,26,10]);
 if(type==="image/webp")return match(0,[82,73,70,70])&&match(8,[87,69,66,80]);
 return false;
}
