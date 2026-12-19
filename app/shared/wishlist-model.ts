export type Collection={id:string;name:string;items:string[]};
export type WishlistState={favorites:string[];collections:Collection[]};
export const LEGACY_KEY="drops-demo-favorites-v1";
export const WISHLIST_KEY="drops-demo-wishlist-v2";
export const initialWishlist:WishlistState={favorites:["nb-370"],collections:[]};
const validId=(v:unknown):v is string=>typeof v==="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(v);
const ids=(v:unknown):string[]=>Array.isArray(v)?[...new Set(v.filter(validId))]:[];
export function parseWishlist(raw:string):WishlistState{
 try{
  const v=JSON.parse(raw);
  if(Array.isArray(v))return {favorites:ids(v),collections:[]};
  if(!v||!Array.isArray(v.favorites))return initialWishlist;
  const favorites=ids(v.favorites),allowed=new Set(favorites),seen=new Set<string>(),assigned=new Set<string>(),collections:Collection[]=[];
  if(Array.isArray(v.collections))for(const f of v.collections){
   if(!f||!validId(f.id)||seen.has(f.id)||typeof f.name!=="string"||!f.name.trim())continue;
   seen.add(f.id);
   const items=ids(f.items).filter(id=>allowed.has(id)&&!assigned.has(id));items.forEach(id=>assigned.add(id));
   collections.push({id:f.id,name:f.name.trim().slice(0,60),items});
  }
  return {favorites,collections};
 }catch{return initialWishlist;}
}
export function toggleFavorite(state:WishlistState,id:string):WishlistState{
 if(!validId(id))return state;
 if(state.favorites.includes(id))return {favorites:state.favorites.filter(v=>v!==id),collections:state.collections.map(f=>({...f,items:f.items.filter(v=>v!==id)}))};
 return {...state,favorites:[...state.favorites,id]};
}
export function createCollection(state:WishlistState,id:string,name:string):WishlistState{
 const title=name.trim().slice(0,60);
 if(!validId(id)||!title||state.collections.some(f=>f.id===id||f.name.toLowerCase()===title.toLowerCase()))return state;
 return {...state,collections:[...state.collections,{id,name:title,items:[]}]};
}
export function moveFavorite(state:WishlistState,id:string,target:string|null):WishlistState{
 if(!state.favorites.includes(id)||(target!==null&&!state.collections.some(f=>f.id===target)))return state;
 return {...state,collections:state.collections.map(f=>({...f,items:f.id===target?[...f.items.filter(v=>v!==id),id]:f.items.filter(v=>v!==id)}))};
}
export function deleteCollection(state:WishlistState,id:string):WishlistState{
 return {...state,collections:state.collections.filter(f=>f.id!==id)};
}
export function ungrouped(state:WishlistState){
 const assigned=new Set(state.collections.flatMap(f=>f.items));return state.favorites.filter(id=>!assigned.has(id));
}
