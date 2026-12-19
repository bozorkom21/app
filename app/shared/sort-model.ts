// Stable catalog ordering; no invented ranking, stock, ratings, sales or dates.
import type {Product} from "../home/data";
export const SORT_OPTIONS=[
 {id:"default",label:"Default / Relevance",description:"Keep the current catalog or search relevance order."},
 {id:"price-asc",label:"Price: Low to High",description:"Lowest confirmed price first."},
 {id:"price-desc",label:"Price: High to Low",description:"Highest confirmed price first."},
 {id:"name-asc",label:"Name: A–Z",description:"Product name in ascending alphabetical order."},
 {id:"name-desc",label:"Name: Z–A",description:"Product name in descending alphabetical order."}
] as const;
export type SortMode=typeof SORT_OPTIONS[number]["id"];
export const DEFAULT_SORT:SortMode="default";
export function readSortMode(raw:unknown):SortMode{return SORT_OPTIONS.find(o=>o.id===raw)?.id??DEFAULT_SORT;}
export function sortLabel(mode:SortMode){return SORT_OPTIONS.find(o=>o.id===mode)?.label??SORT_OPTIONS[0].label;}
const names=new Intl.Collator("en",{sensitivity:"base",numeric:true});
export function sortProducts(products:readonly Product[],mode:SortMode,priceOf:(value:string)=>number|null):Product[]{
 const order=readSortMode(mode);
 if(order===DEFAULT_SORT)return [...products];
 return products.map((product,index)=>({product,index,price:priceOf(product.price)})).sort((a,b)=>{
  let comparison=0;
  if(order==="price-asc"||order==="price-desc"){
   if(a.price===null||b.price===null)comparison=a.price===b.price?0:a.price===null?1:-1;
   else comparison=(a.price-b.price)*(order==="price-asc"?1:-1);
  }else comparison=names.compare(a.product.name,b.product.name)*(order==="name-asc"?1:-1);
  return comparison||a.index-b.index;
 }).map(row=>row.product);
}
// Decorate only existing internal result/product paths. Keep all other parameters, including filters.
export function withSortMode(href:string,raw:unknown){
 if(!/^\/(?:search\/results|new-arrivals|recently-viewed|categories\/[a-z0-9-]+|product\/[a-z0-9-]+)(?:\?|$)/.test(href))return href;
 const [path,query=""]=href.split("?"),params=new URLSearchParams(query);
 params.delete("sort");
 const mode=readSortMode(raw);
 if(mode!==DEFAULT_SORT)params.set("sort",mode);
 const qs=params.toString();return path+(qs?"?"+qs:"");
}
