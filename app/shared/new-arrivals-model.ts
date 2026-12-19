// New Arrival is a label from the supplied designs, not a release date or inventory claim.
import type {Product} from "../home/data";
import type {SearchOrigin} from "./search-model";
export type ArrivalSource="home"|"explore"|"store";
export type ArrivalCollection={source:ArrivalSource;title:string;items:readonly Pick<Product,"id">[]};
export type ArrivalEntry={product:Product;sources:ArrivalSource[]};
const sourceOrder:readonly ArrivalSource[]=["home","explore","store"];
export function newArrivalEntries(catalog:readonly Product[],collections:readonly ArrivalCollection[]):ArrivalEntry[]{
 const products=new Map(catalog.map(p=>[p.id,p])),entries=new Map<string,ArrivalEntry>();
 for(const source of sourceOrder){
  for(const collection of collections){
   if(collection.source!==source||collection.title!=="New Arrival")continue;
   for(const item of collection.items){
    const product=products.get(item.id);if(!product)continue;
    const existing=entries.get(item.id);
    if(existing){if(!existing.sources.includes(source))existing.sources.push(source);}
    else entries.set(item.id,{product,sources:[source]});
   }
  }
 }
 return [...entries.values()];
}
const safeOrigin=(origin:unknown)=>origin==="explore"?"explore":"home";
// Query is bounded by SearchModel at each UI entry; URLs use fixed internal destinations.
export function newArrivalsRoute(origin:SearchOrigin,query=""){
 const params=new URLSearchParams({from:safeOrigin(origin)});
 if(query)params.set("q",query);
 return "/new-arrivals?"+params.toString();
}
export function arrivalProductRoute(productId:string,origin:SearchOrigin,query=""){
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(productId))return newArrivalsRoute(origin,query);
 const params=new URLSearchParams({via:"arrivals",from:safeOrigin(origin)});
 if(query)params.set("q",query);
 return "/product/"+productId+"?"+params.toString();
}
export function productArrivalsBack(view:unknown,member:boolean,origin:SearchOrigin,query:string){
 return view==="arrivals"&&member?{href:newArrivalsRoute(origin,query),label:"Back to new arrivals"}:null;
}
