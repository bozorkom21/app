// URL-only demonstration state; never a stock or purchase authorization service.
import type {Product} from "../home/data";
import type {BrandEntry} from "./brand-model";
import type {CategoryGroup} from "./category-model";
export type AvailabilityState="standard"|"unavailable";
export function readAvailability(raw:unknown):AvailabilityState{
 const value=Array.isArray(raw)?raw[0]:raw;
 return value==="unavailable"?"unavailable":"standard";
}
export function canDemoPurchase(productId:string,supportedId:string,state:AvailabilityState){
 return state==="standard"&&productId===supportedId;
}
const validId=(id:string)=>/^[a-z0-9][a-z0-9-]{0,79}$/.test(id);
export function withAvailabilityState(href:string,state:AvailabilityState){
 const [path,query=""]=href.split("?");
 if(!/^\/product\/[a-z0-9][a-z0-9-]{0,79}(?:\/gallery)?$/.test(path)||href.includes("#"))return href;
 const params=new URLSearchParams(query);params.delete("state");
 if(state==="unavailable")params.set("state","unavailable");
 const qs=params.toString();return path+(qs?"?"+qs:"");
}
// Restrict a related collection to the original directory when membership is established.
// Other contexts (including search and viewed) may browse related catalog entries.
export function alternativeScope(product:Product,via:unknown,category:unknown,brand:unknown,categories:readonly CategoryGroup[],brands:readonly BrandEntry[],arrivalIds:readonly string[]):readonly string[]|undefined{
 if(via==="category")return categories.find(c=>c.id===category&&c.productIds.includes(product.id))?.productIds;
 if(via==="brand")return brands.find(b=>b.id===brand&&b.id===product.brandId&&b.productIds.includes(product.id))?.productIds;
 if(via==="arrivals"&&arrivalIds.includes(product.id))return arrivalIds;
 return undefined;
}
export function relatedAlternatives(product:Product,catalog:readonly Product[],categories:readonly CategoryGroup[],brands:readonly BrandEntry[],scope?:readonly string[]):Product[]{
 if(!catalog.some(p=>p.id===product.id)||!validId(product.id))return [];
 const brandIds=new Set(brands.find(b=>b.id===product.brandId&&b.productIds.includes(product.id))?.productIds??[]);
 const relatedCategories=new Set(categories.filter(c=>c.productIds.includes(product.id)).flatMap(c=>c.productIds));
 const allowed=scope?new Set(scope):null,seen=new Set<string>(),ranked:{product:Product;rank:number;index:number}[]=[];
 catalog.forEach((candidate,index)=>{
  if(candidate.id===product.id||!validId(candidate.id)||seen.has(candidate.id)||allowed&&!allowed.has(candidate.id))return;
  seen.add(candidate.id);
  const sameBrand=candidate.brandId===product.brandId&&brandIds.has(candidate.id),sameCategory=relatedCategories.has(candidate.id);
  if(sameBrand||sameCategory)ranked.push({product:candidate,rank:sameBrand?0:1,index});
 });
 // Stable source order within each relation; no availability, fit or popularity inference.
 return ranked.sort((a,b)=>a.rank-b.rank||a.index-b.index).map(row=>row.product);
}
