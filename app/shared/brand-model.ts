// Brand directory uses only original logo metadata and exact canonical product IDs.
import type {Product} from "../home/data";
import type {SearchOrigin} from "./search-model";
import type {exploreBrands} from "../explore/data";
export type BrandId=typeof exploreBrands[number]["id"];
export type BrandSource={id:string;label:string;asset:number;assetGroup:"home"|"explore"};
export type BrandEntry=BrandSource&{productIds:string[];count:number};
export type BrandSection={letter:string;brands:BrandEntry[]};
const uniqueProducts=(catalog:readonly Product[])=>[...new Map(catalog.map(p=>[p.id,p])).values()];
export function brandEntries(sources:readonly BrandSource[],catalog:readonly Product[]):BrandEntry[]{
 const products=uniqueProducts(catalog),seen=new Set<string>();
 return sources.flatMap(brand=>{
  if(seen.has(brand.id))return [];seen.add(brand.id);
  const productIds=products.filter(p=>p.brandId===brand.id).map(p=>p.id);
  return [{...brand,productIds,count:productIds.length}];
 });
}
export function findBrand(entries:readonly BrandEntry[],id:unknown){
 return entries.find(b=>b.id===id);
}
export function brandMembers(catalog:readonly Product[],brand:BrandEntry){
 const ids=new Set(brand.productIds);
 return uniqueProducts(catalog).filter(p=>p.brandId===brand.id&&ids.has(p.id));
}
export function filterBrands(entries:readonly BrandEntry[],normalizedQuery:string){
 const tokens=normalizedQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return entries.filter(b=>tokens.every(t=>b.label.toLowerCase().includes(t)));
}
export function groupBrands(entries:readonly BrandEntry[]):BrandSection[]{
 const sections=new Map<string,BrandEntry[]>();
 const sorted=[...entries].sort((a,b)=>a.label.localeCompare(b.label,"en")||a.id.localeCompare(b.id,"en"));
 for(const brand of sorted){
  const letter=brand.label.charAt(0).toUpperCase()||"#";
  const items=sections.get(letter)??[];items.push(brand);sections.set(letter,items);
 }
 return [...sections].map(([letter,brands])=>({letter,brands}));
}
export function brandDirectorySummary(entries:readonly BrandEntry[]){
 return {brands:entries.length,withProducts:entries.filter(b=>b.count>0).length,logoOnly:entries.filter(b=>b.count===0).length,products:new Set(entries.flatMap(b=>b.productIds)).size};
}
const safeOrigin=(origin:unknown)=>origin==="explore"?"explore":"home";
// All destinations are fixed internal routes; only bounded values read by SearchModel enter these helpers.
export function brandDirectoryRoute(origin:SearchOrigin,query=""){
 const params=new URLSearchParams({from:safeOrigin(origin)});if(query)params.set("q",query);
 return "/brands?"+params.toString();
}
export function brandResultsRoute(id:string,origin:SearchOrigin,query="",directoryQuery=""){
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id))return brandDirectoryRoute(origin,directoryQuery);
 const params=new URLSearchParams({brand:id,from:safeOrigin(origin)});
 if(query)params.set("q",query);if(directoryQuery)params.set("bq",directoryQuery);
 return "/search/results?"+params.toString();
}
export function brandProductRoute(product:Product,brand:BrandEntry,origin:SearchOrigin,query="",directoryQuery=""){
 if(product.brandId!==brand.id||!brand.productIds.includes(product.id)||!(/^[a-z0-9][a-z0-9-]{0,79}$/).test(product.id))return brandResultsRoute(brand.id,origin,query,directoryQuery);
 const params=new URLSearchParams({via:"brand",brand:brand.id,from:safeOrigin(origin)});
 if(query)params.set("q",query);if(directoryQuery)params.set("bq",directoryQuery);
 return "/product/"+product.id+"?"+params.toString();
}
export function productBrandBack(view:unknown,brand:unknown,actualBrand:string,origin:SearchOrigin,query:string,directoryQuery:string){
 if(view!=="brand"||typeof brand!=="string"||brand!==actualBrand||!(/^[a-z0-9][a-z0-9-]{0,79}$/).test(brand))return null;
 return {href:brandResultsRoute(brand,origin,query,directoryQuery),label:"Back to brand products"};
}
