// Search uses only existing demo catalog entries; no analytics or network search.
import type {Product} from "../home/data";
export const SEARCH_QUERY_LIMIT=80;
export const RECENT_QUERY_LIMIT=10;
export const SEARCH_SUGGESTION_LIMIT=6;
export const SEARCH_HISTORY_KEY="drops-demo-search-history-v1";
export type SearchOrigin="home"|"explore";
export function parseSearchOrigin(value:unknown):SearchOrigin{return value==="explore"?"explore":"home";}
export function searchBackRoute(origin:SearchOrigin){return parseSearchOrigin(origin)==="explore"?"/explore":"/home";}
export function normalizeSearchQuery(value:string){return Array.from(value,char=>{const code=char.charCodeAt(0);return code<32||code===127?" ":char;}).join("").trim().replace(/\s+/g," ").slice(0,SEARCH_QUERY_LIMIT).trim();}
const key=(value:string)=>normalizeSearchQuery(value).toLowerCase();
export function catalogMatches(catalog:readonly Product[],query:string):Product[]{
 const q=key(query);if(!q)return [];
 const tokens=q.split(" "),seen=new Set<string>();
 return catalog.flatMap((product,index)=>{
  if(seen.has(product.id))return [];seen.add(product.id);
  const name=product.name.toLowerCase(),brand=product.brand.toLowerCase(),text=name+" "+brand;
  if(!tokens.every(token=>text.includes(token)))return [];
  const rank=name===q?0:name.startsWith(q)?1:brand===q?2:name.includes(q)?3:brand.startsWith(q)?4:5;
  return [{product,index,rank}];
 }).sort((a,b)=>a.rank-b.rank||a.index-b.index).map(item=>item.product);
}
export function searchSuggestions(catalog:readonly Product[],query:string){return catalogMatches(catalog,query).slice(0,SEARCH_SUGGESTION_LIMIT);}
export function parseRecentQueries(raw:string,catalog:readonly Product[]):string[]{
 if(raw.length>16384)return [];
 try{
  const parsed:unknown=JSON.parse(raw);if(!Array.isArray(parsed))return [];
  const result:string[]=[],seen=new Set<string>();
  for(const value of parsed){
   if(typeof value!=="string")continue;
   const q=normalizeSearchQuery(value),id=key(q);
   if(!id||seen.has(id)||!catalogMatches(catalog,q).length)continue;
   seen.add(id);result.push(q);if(result.length===RECENT_QUERY_LIMIT)break;
  }
  return result;
 }catch{return [];}
}
export function rememberSearch(history:readonly string[],query:string,catalog:readonly Product[]):string[]{
 const q=normalizeSearchQuery(query);
 if(!q||!catalogMatches(catalog,q).length)return [...history];
 return [q,...history.filter(value=>key(value)!==key(q))].slice(0,RECENT_QUERY_LIMIT);
}
export function removeRecentQuery(history:readonly string[],query:string){return history.filter(value=>key(value)!==key(query));}

// Bounded internal navigation only. Queries are not credentials; do not enter personal data.
export type SearchView="search"|"results";
export function parseSearchView(value:unknown):SearchView|null{return value==="search"||value==="results"?value:null;}
export function readSearchQuery(value:unknown){return typeof value==="string"?normalizeSearchQuery(value):"";}
export function searchRoute(origin:SearchOrigin,query=""){
 const params=new URLSearchParams({from:parseSearchOrigin(origin)});
 const q=readSearchQuery(query);if(q)params.set("q",q);
 return "/search?"+params.toString();
}
export function searchResultsRoute(query:string,origin:SearchOrigin){
 const q=readSearchQuery(query);
 if(!q)return searchRoute(origin);
 return "/search/results?"+new URLSearchParams({q,from:parseSearchOrigin(origin)}).toString();
}
export function searchProductRoute(id:string,query:string,origin:SearchOrigin,view:SearchView){
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id))return searchRoute(origin);
 const q=readSearchQuery(query);
 return "/product/"+id+(q?"?"+new URLSearchParams({via:view,q,from:parseSearchOrigin(origin)}).toString():"");
}
export function productSearchBack(view:unknown,query:unknown,origin:unknown):{href:string;label:string}|null{
 const via=parseSearchView(view),q=readSearchQuery(query),from=parseSearchOrigin(origin);
 if(!via||!q)return null;
 return via==="results"?{href:searchResultsRoute(q,from),label:"Back to search results"}:{href:searchRoute(from,q),label:"Back to search"};
}
export function searchResultSummary(catalog:readonly Product[],query:string){
 const term=readSearchQuery(query),products=catalogMatches(catalog,term);
 return {term,products,count:products.length};
}

// Alternatives are existing brand searches, never guessed corrections or popularity.
export type SearchBrand={id:string;label:string;asset:number};
export type SearchAlternative=SearchBrand&{query:string;count:number};
export const SEARCH_ALTERNATIVE_LIMIT=4;
export const SEARCH_EMPTY_PREVIEW_QUERY="unknown";
export function searchEmptyAlternatives(catalog:readonly Product[],brands:readonly SearchBrand[],query:string):SearchAlternative[]{
 const term=readSearchQuery(query);
 if(!term||catalogMatches(catalog,term).length)return [];
 const tokens=key(term).split(" ").filter(token=>token.length>=2);
 const seen=new Set<string>(),ids=new Set<string>();
 return brands.flatMap((brand,index)=>{
  const q=readSearchQuery(brand.label),id=key(q);
  if(!q||seen.has(id)||ids.has(brand.id)||!catalog.some(p=>p.brandId===brand.id))return [];
  const matches=catalogMatches(catalog,q);
  if(!matches.length)return [];
  seen.add(id);ids.add(brand.id);
  const text=brand.label.toLowerCase()+" "+catalog.filter(p=>p.brandId===brand.id).map(p=>p.name.toLowerCase()).join(" ");
  const relevance=tokens.filter(token=>text.includes(token)).length;
  return [{alternative:{...brand,query:q,count:matches.length},relevance,index}];
 }).sort((a,b)=>b.relevance-a.relevance||a.index-b.index).slice(0,SEARCH_ALTERNATIVE_LIMIT).map(row=>row.alternative);
}
// The legacy state=empty preview is only a default query, never a forced result state.
export function resolveSearchResultsQuery(query:string|null,state:string|null){
 return readSearchQuery(query===null&&state==="empty"?SEARCH_EMPTY_PREVIEW_QUERY:query);
}
export function searchEmptyActions(term:string,origin:SearchOrigin){
 return {edit:searchRoute(origin,term),clear:searchRoute(origin),browse:searchBackRoute(origin)};
}
