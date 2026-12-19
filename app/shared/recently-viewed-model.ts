// Tab-local convenience history, no timestamps, account IDs or analytics.
import type {Product} from "../home/data";
import type {SearchOrigin} from "./search-model";
export const RECENTLY_VIEWED_KEY="drops:recently-viewed:v1";
export const RECENTLY_VIEWED_LIMIT=20;
const EMPTY="[]";
export function cleanViewedIds(value:unknown,allowed:readonly string[]):string[]{
 if(!Array.isArray(value))return [];
 const known=new Set(allowed),seen=new Set<string>();
 for(const id of value){
  if(typeof id==="string"&&id.length<=80&&known.has(id))seen.add(id);
  if(seen.size===RECENTLY_VIEWED_LIMIT)break;
 }
 return [...seen];
}
export function parseViewedIds(raw:unknown,allowed:readonly string[]):string[]{
 if(typeof raw!=="string"||raw.length>4096)return [];
 try{return cleanViewedIds(JSON.parse(raw),allowed);}catch{return [];}
}
export function rememberViewed(history:readonly string[],id:string,allowed:readonly string[]){
 return cleanViewedIds(allowed.includes(id)?[id,...history]:history,allowed);
}
export function removeViewed(history:readonly string[],id:string,allowed:readonly string[]){
 return cleanViewedIds(history.filter(item=>item!==id),allowed);
}
export function viewedProducts(catalog:readonly Product[],history:readonly string[]){
 const items=new Map(catalog.map(p=>[p.id,p]));
 return cleanViewedIds(history,[...items.keys()]).flatMap(id=>{const p=items.get(id);return p?[p]:[];});
}
type HistoryStorage=Pick<Storage,"getItem"|"setItem"|"removeItem">;
// Dependency-injected storage allows real failure-path tests without a browser.
export function createViewedStore(allowed:readonly string[],getStorage:()=>HistoryStorage){
 let fallback=EMPTY,memoryOnly=false;
 const listeners=new Set<()=>void>();
 function snapshot(){
  if(memoryOnly)return fallback;
  try{fallback=JSON.stringify(parseViewedIds(getStorage().getItem(RECENTLY_VIEWED_KEY),allowed));return fallback;}catch{return fallback;}
 }
 function update(change:(old:readonly string[])=>string[]){
  const previous=snapshot(),next=JSON.stringify(change(parseViewedIds(previous,allowed)));
  if(next===previous&&!memoryOnly)return;
  fallback=next;
  try{const storage=getStorage();if(next===EMPTY)storage.removeItem(RECENTLY_VIEWED_KEY);else storage.setItem(RECENTLY_VIEWED_KEY,next);memoryOnly=false;}catch{memoryOnly=true;}
  listeners.forEach(listener=>listener());
 }
 return {snapshot,subscribe(listener:()=>void){listeners.add(listener);return ()=>{listeners.delete(listener);};},record(id:string){if(allowed.includes(id))update(old=>rememberViewed(old,id,allowed));},remove(id:string){update(old=>removeViewed(old,id,allowed));},clear(){// Always attempt to remove the key, including malformed persisted data.
  fallback=EMPTY;try{getStorage().removeItem(RECENTLY_VIEWED_KEY);memoryOnly=false;}catch{memoryOnly=true;}listeners.forEach(listener=>listener());
 }};
}
export function recentlyViewedRoute(origin:SearchOrigin,query=""){
 const params=new URLSearchParams({from:origin==="explore"?"explore":"home"});
 if(query)params.set("q",query);
 return "/recently-viewed?"+params.toString();
}
export function viewedProductRoute(id:string,origin:SearchOrigin,query=""){
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id))return recentlyViewedRoute(origin,query);
 const params=new URLSearchParams({via:"viewed",from:origin==="explore"?"explore":"home"});
 if(query)params.set("q",query);
 return "/product/"+id+"?"+params.toString();
}
export function productViewedBack(view:unknown,origin:SearchOrigin,query:string){
 // ProductPage already validates the product ID; history may be cleared while the page is open.
 return view==="viewed"?{href:recentlyViewedRoute(origin,query),label:"Back to recently viewed"}:null;
}
