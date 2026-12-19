// Conservative demo taxonomy: only explicit words in known catalog titles.
// The categories overlap; they do not imply verified size, gender fit or sport performance.
import type {Product} from "../home/data";
import type {SearchOrigin} from "./search-model";

export const CATEGORY_DEFINITIONS=[
 {id:"lifestyle",label:"Lifestyle",query:"Lifestyle",word:"lifestyle"},
 {id:"men",label:"Men Footwear",query:"Men",word:"men"},
 {id:"sneakers",label:"Sneakers",query:"Sneakers",word:"sneakers"},
 {id:"running",label:"Running",query:"Running",word:"running"}
] as const;
export type CategoryId=typeof CATEGORY_DEFINITIONS[number]["id"];
export type CategoryDefinition=typeof CATEGORY_DEFINITIONS[number];
export type CategoryGroup=CategoryDefinition&{productIds:string[];count:number;cover:Product};
export type CategoryEntry=CategoryGroup;
export function categoryGroups(catalog:readonly Product[]):CategoryGroup[]{
 const unique=[...new Map(catalog.map(p=>[p.id,p])).values()];
 return CATEGORY_DEFINITIONS.flatMap(def=>{
  const products=unique.filter(p=>p.name.toLowerCase().split(/[^a-z]+/).includes(def.word));
  if(!products.length)return [];
  return [{...def,productIds:products.map(p=>p.id),count:products.length,cover:products[0]}];
 });
}
export function categorySearchEquivalent(group:CategoryGroup,matches:readonly Product[]){
 const ids=new Set(matches.map(p=>p.id));
 return ids.size===group.count&&group.productIds.every(id=>ids.has(id));
}
export function filterCategories<T extends CategoryGroup>(categories:readonly T[],normalizedQuery:string):T[]{
 const words=normalizedQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
 return categories.filter(c=>words.every(word=>(c.label+" "+c.query).toLowerCase().includes(word)));
}
export function categoryCoverage(categories:readonly CategoryGroup[]){
 return new Set(categories.flatMap(c=>c.productIds)).size;
}
export function parseCategoryId(value:unknown):CategoryId|null{
 return CATEGORY_DEFINITIONS.find(c=>c.id===value)?.id??null;
}

// A category is a set of known product IDs, not an approximate text search.
export function categoryMembers(catalog:readonly Product[],slug:unknown):Product[]{
 const group=categoryGroups(catalog).find(c=>c.id===parseCategoryId(slug));
 if(!group)return [];
 const members=new Map(catalog.map(p=>[p.id,p]));
 return group.productIds.flatMap(id=>{const p=members.get(id);return p?[p]:[];});
}
// Query values are normalized with SearchModel at the UI boundary before being passed here.
const originParam=(origin:unknown)=>origin==="explore"?"explore":"home";
export function categoryDirectoryRoute(origin:SearchOrigin,filter=""){
 const params=new URLSearchParams({from:originParam(origin)});
 if(filter)params.set("q",filter);
 return "/categories?"+params.toString();
}
export function categoryProductsRoute(slug:unknown,origin:SearchOrigin,query="",directoryQuery=""){
 const id=parseCategoryId(slug);
 if(!id)return categoryDirectoryRoute(origin,directoryQuery);
 const params=new URLSearchParams({from:originParam(origin)});
 if(query)params.set("q",query);
 if(directoryQuery)params.set("cq",directoryQuery);
 return "/categories/"+id+"?"+params.toString();
}
export function categoryProductRoute(productId:string,slug:unknown,origin:SearchOrigin,query="",directoryQuery=""){
 const id=parseCategoryId(slug);
 if(!id||!(/^[a-z0-9][a-z0-9-]{0,79}$/).test(productId))return categoryProductsRoute(id,origin,query,directoryQuery);
 const params=new URLSearchParams({via:"category",category:id,from:originParam(origin)});
 if(query)params.set("q",query);
 if(directoryQuery)params.set("cq",directoryQuery);
 return "/product/"+productId+"?"+params.toString();
}
export function productCategoryBack(view:unknown,slug:unknown,origin:SearchOrigin,query:string,directoryQuery:string,allowedCategories:readonly CategoryId[]){
 const id=parseCategoryId(slug);
 if(view!=="category"||!id||!allowedCategories.includes(id))return null;
 return {href:categoryProductsRoute(id,origin,query,directoryQuery),label:"Back to category products"};
}
