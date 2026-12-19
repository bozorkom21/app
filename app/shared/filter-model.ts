// All price values are integer cents; size evidence is supplied from the original demo variants.
import type {Product} from "../home/data";
import type {CategoryGroup,CategoryId} from "./category-model";
import type {BrandEntry} from "./brand-model";
export type FilterState={min:number|null;max:number|null;brands:string[];categories:CategoryId[];sizes:number[]};
export type FilterDraft=Omit<FilterState,"min"|"max">&{min:string;max:string};
export type SizeEvidence=Readonly<Record<string,readonly number[]>>;
export type FilterOptions={price:{min:number;max:number}|null;brands:{id:string;label:string}[];categories:{id:CategoryId;label:string;productIds:string[]}[];sizes:number[];sizeEvidence:SizeEvidence};
export const emptyFilters=():FilterState=>({min:null,max:null,brands:[],categories:[],sizes:[]});
export function priceCents(value:string):number|null{
 const m=/^\$(\d{1,7})[,.](\d{2})$/.exec(value);
 return m?Number(m[1])*100+Number(m[2]):null;
}
export function buildFilterOptions(catalog:readonly Product[],brands:readonly BrandEntry[],categories:readonly CategoryGroup[],evidence:SizeEvidence):FilterOptions{
 const prices=catalog.map(p=>priceCents(p.price)).filter((p):p is number=>p!==null);
 const ids=new Set(catalog.map(p=>p.id)),sizeEvidence:Record<string,readonly number[]>={};
 for(const [id,sizes] of Object.entries(evidence))if(ids.has(id))sizeEvidence[id]=[...new Set(sizes.filter(s=>Number.isSafeInteger(s)&&s>0))].sort((a,b)=>a-b);
 return {price:prices.length?{min:Math.min(...prices),max:Math.max(...prices)}:null,brands:brands.filter(b=>b.count>0&&catalog.some(p=>p.brandId===b.id)).map(({id,label})=>({id,label})),categories:categories.map(({id,label,productIds})=>({id,label,productIds:productIds.filter(id=>ids.has(id))})).filter(c=>c.productIds.length),sizes:[...new Set(Object.values(sizeEvidence).flat())].sort((a,b)=>a-b),sizeEvidence};
}
function selected<T>(value:unknown,allowed:readonly T[]):T[]{return Array.isArray(value)?allowed.filter(v=>value.includes(v)):[];}
function validPrice(value:unknown,options:FilterOptions):value is number{
 return typeof value==="number"&&Number.isSafeInteger(value)&&!!options.price&&value>=options.price.min&&value<=options.price.max;
}
export function readFilters(raw:unknown,options:FilterOptions):FilterState{
 const blank=emptyFilters();
 if(typeof raw!=="string"||!raw||raw.length>1024)return blank;
 try{
  const v:unknown=JSON.parse(raw);
  if(!v||typeof v!=="object"||Array.isArray(v))return blank;
  const r=v as Record<string,unknown>,min=validPrice(r.min,options)?r.min:null,max=validPrice(r.max,options)?r.max:null;
  return {min:min!==null&&max!==null&&min>max?null:min,max:min!==null&&max!==null&&min>max?null:max,brands:selected(r.brands,options.brands.map(b=>b.id)),categories:selected(r.categories,options.categories.map(c=>c.id)),sizes:selected(r.sizes,options.sizes)};
 }catch{return blank;}
}
export function activeFilterCount(f:FilterState){return Number(f.min!==null||f.max!==null)+Number(f.brands.length>0)+Number(f.categories.length>0)+Number(f.sizes.length>0);}
export function encodeFilters(f:FilterState){return activeFilterCount(f)?JSON.stringify(f):"";}
export function toFilterDraft(f:FilterState):FilterDraft{return {...f,min:f.min===null?"":(f.min/100).toFixed(2),max:f.max===null?"":(f.max/100).toFixed(2),brands:[...f.brands],categories:[...f.categories],sizes:[...f.sizes]};}
function draftMoney(raw:string):number|null|undefined{
 const s=raw.trim();if(!s)return null;
 const m=/^(\d{1,7})(?:[.,](\d{1,2}))?$/.exec(s);
 if(!m)return undefined;
 return Number(m[1])*100+Number((m[2]??"").padEnd(2,"0"));
}
export function validateFilterDraft(draft:FilterDraft,options:FilterOptions):{filters:FilterState;error:null}|{filters:null;error:string}{
 const min=draftMoney(draft.min),max=draftMoney(draft.max);
 if(min===undefined||max===undefined)return {filters:null,error:"Enter a valid price with up to two decimal places."};
 if((min!==null&&!validPrice(min,options))||(max!==null&&!validPrice(max,options)))return {filters:null,error:"Enter a price within the catalog range."};
 if(min!==null&&max!==null&&min>max)return {filters:null,error:"Minimum price cannot exceed maximum price."};
 return {filters:{min,max,brands:selected(draft.brands,options.brands.map(b=>b.id)),categories:selected(draft.categories,options.categories.map(c=>c.id)),sizes:selected(draft.sizes,options.sizes)},error:null};
}
export function toggleFilterValue<T>(items:readonly T[],value:T,checked:boolean):T[]{return checked?[...new Set([...items,value])]:items.filter(v=>v!==value);}
export function applyFilters(catalog:readonly Product[],f:FilterState,options:FilterOptions):Product[]{
 const seen=new Set<string>(),categoryIds=new Set(options.categories.filter(c=>f.categories.includes(c.id)).flatMap(c=>c.productIds));
 return catalog.filter(p=>{
  if(seen.has(p.id))return false;seen.add(p.id);
  const price=priceCents(p.price);
  if((f.min!==null||f.max!==null)&&(price===null||(f.min!==null&&price<f.min)||(f.max!==null&&price>f.max)))return false;
  if(f.brands.length&&!f.brands.includes(p.brandId))return false;
  if(f.categories.length&&!categoryIds.has(p.id))return false;
  if(f.sizes.length&&!f.sizes.some(size=>Object.hasOwn(options.sizeEvidence,p.id)&&options.sizeEvidence[p.id].includes(size)))return false;
  return true;
 });
}
// Only decorate already-constructed internal result/product links; never navigate to user-provided URLs.
export function withFilterToken(href:string,raw:unknown){
 if(!/^\/(?:search\/results|new-arrivals|recently-viewed|categories\/[a-z0-9-]+|product\/[a-z0-9-]+)(?:\?|$)/.test(href))return href;
 const [path,query=""]=href.split("?"),params=new URLSearchParams(query);
 params.delete("f");
 if(typeof raw==="string"&&raw.length>0&&raw.length<=1024){
  try{const value:unknown=JSON.parse(raw);if(value&&typeof value==="object"&&!Array.isArray(value))params.set("f",raw);}catch{/* invalid context ignored */}
 }
 const qs=params.toString();return path+(qs?"?"+qs:"");
}
