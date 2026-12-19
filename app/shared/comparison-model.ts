// Comparison stores only explicit, canonical product IDs; no browsing history or user data.
import type {Product} from "../home/data";
import type {Specification} from "./specification-model";
import type {ProductReviewEvidence} from "./product-review-model";
import type {GalleryImage} from "./product-gallery-model";
export const COMPARISON_LIMIT=4;
export const COMPARISON_KEY="drops:comparison:v1";
export const validComparisonId=(value:unknown):value is string=>typeof value==="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(value);
export function cleanComparisonIds(raw:unknown,allowed:readonly string[]):string[]{
 if(!Array.isArray(raw))return [];
 const known=new Set(allowed),ids=new Set<string>();
 for(const id of raw){if(validComparisonId(id)&&known.has(id))ids.add(id);if(ids.size===COMPARISON_LIMIT)break;}
 return [...ids];
}
export function parseComparisonIds(raw:unknown,allowed:readonly string[]){
 if(typeof raw!=="string"||raw.length>4096)return [];
 try{return cleanComparisonIds(JSON.parse(raw),allowed);}catch{return [];}
}
export type ComparisonChange={ids:string[];status:"added"|"duplicate"|"limit"|"invalid"};
export function addComparisonId(old:readonly string[],id:string,allowed:readonly string[]):ComparisonChange{
 const ids=cleanComparisonIds(old,allowed);
 if(!validComparisonId(id)||!allowed.includes(id))return {ids,status:"invalid"};
 if(ids.includes(id))return {ids,status:"duplicate"};
 if(ids.length>=COMPARISON_LIMIT)return {ids,status:"limit"};
 return {ids:[...ids,id],status:"added"};
}
export function comparisonProducts(catalog:readonly Product[],ids:readonly string[]){
 const byId=new Map(catalog.map(p=>[p.id,p]));
 return cleanComparisonIds(ids,[...byId.keys()]).flatMap(id=>{const p=byId.get(id);return p?[p]:[];});
}
type ComparisonStorage=Pick<Storage,"getItem"|"setItem"|"removeItem">;
export function createComparisonStore(allowed:readonly string[],getStorage:()=>ComparisonStorage){
 let memory="[]",memoryOnly=false;
 const listeners=new Set<()=>void>();
 function snapshot(){if(memoryOnly)return memory;try{memory=JSON.stringify(parseComparisonIds(getStorage().getItem(COMPARISON_KEY),allowed));}catch{/* keep memory */}return memory;}
 function commit(ids:readonly string[]){
  memory=JSON.stringify(cleanComparisonIds(ids,allowed));
  try{const storage=getStorage();if(memory==="[]")storage.removeItem(COMPARISON_KEY);else storage.setItem(COMPARISON_KEY,memory);memoryOnly=false;}catch{memoryOnly=true;}
  listeners.forEach(listener=>listener());return !memoryOnly;
 }
 return {snapshot,subscribe(listener:()=>void){listeners.add(listener);return ()=>{listeners.delete(listener);};},
 add(id:string){const change=addComparisonId(parseComparisonIds(snapshot(),allowed),id,allowed);return {...change,persisted:change.status==="added"?commit(change.ids):!memoryOnly};},
 remove(id:string){return commit(parseComparisonIds(snapshot(),allowed).filter(value=>value!==id));},
 clear(){return commit([]);}};
}
export type ComparisonCell={status:"known";value:string;source:string}|{status:"unknown"};
export type ComparisonItem={product:Product;title:string;photo?:GalleryImage;cells:Record<string,ComparisonCell>};
export const COMPARISON_ROWS=[
 ["price","Catalog price"],["brand","Brand"],["categories","Catalog categories"],["sizes","Documented size labels"],["colors","Documented color options"],["rating","Demo aggregate rating"],["reviews","Demo review count"],["materials","Materials and construction"],["weight","Weight"],["dimensions","Physical dimensions"],["country","Country of manufacture"],["technology","Technologies"],["certification","Certifications"],["warranty","Warranty"]
] as const;
const unknown:ComparisonCell={status:"unknown"};
export function comparisonItem(product:Product,title:string,photo:GalleryImage|undefined,spec:Specification,reviews:ProductReviewEvidence,priceOf:(value:string)=>number|null,sourceLabels:Readonly<Record<string,string>>):ComparisonItem{
 const cells:Record<string,ComparisonCell>={};
 for(const [id] of COMPARISON_ROWS)cells[id]=unknown;
 if(priceOf(product.price)!==null)cells.price={status:"known",value:product.price,source:"Original catalog"};
 if(spec.productId===product.id)for(const row of spec.groups.flatMap(g=>g.rows)){
  if(Object.hasOwn(cells,row.id)&&row.id!=="price"&&row.id!=="rating"&&row.id!=="reviews"&&row.status==="known")cells[row.id]={status:"known",value:row.value,source:sourceLabels[row.source]??row.source};
 }
 const aggregate=reviews.productId===product.id&&reviews.aggregate?.productId===product.id?reviews.aggregate:null;
 if(aggregate){cells.rating={status:"known",value:aggregate.rating.toFixed(1)+" / 5",source:"Original design aggregate"};cells.reviews={status:"known",value:String(aggregate.count),source:"Original design aggregate"};}
 return {product,title,photo,cells};
}
// These helpers receive canonical product paths already normalized by GalleryContext.
export function compareHref(detailHref:string){
 const [path,query=""]=detailHref.split("?"),match=/^\/product\/([a-z0-9][a-z0-9-]{0,79})$/.exec(path);
 if(!match||detailHref.includes("#"))return "/compare";
 const params=new URLSearchParams(query);params.set("product",match[1]);return "/compare?"+params.toString();
}
