// Conservative demo taxonomy: only explicit words in known catalog titles.
// The categories overlap; they do not imply verified size, gender fit or sport performance.
import type {Product} from "../home/data";

export const CATEGORY_DEFINITIONS=[
 {id:"lifestyle",label:"Lifestyle",query:"Lifestyle",word:"lifestyle"},
 {id:"men",label:"Men Footwear",query:"Men",word:"men"},
 {id:"sneakers",label:"Sneakers",query:"Sneakers",word:"sneakers"},
 {id:"running",label:"Running",query:"Running",word:"running"}
] as const;
export type CategoryId=typeof CATEGORY_DEFINITIONS[number]["id"];
export type CategoryDefinition=typeof CATEGORY_DEFINITIONS[number];
export type CategoryGroup=CategoryDefinition&{productIds:string[];count:number;cover:Product};
export type CategoryEntry=CategoryGroup&{searchEquivalent:boolean};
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
