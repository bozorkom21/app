"use client";
import {useSyncExternalStore} from "react";
import {LEGACY_KEY,WISHLIST_KEY,initialWishlist,parseWishlist,toggleFavorite,createCollection,moveFavorite,deleteCollection,type WishlistState} from "../../shared/wishlist-model";
const initial=JSON.stringify(initialWishlist);
let fallback=initial,memoryOnly=false;
const listeners=new Set<()=>void>();
function snapshot(){
 if(memoryOnly)return fallback;
 try{return sessionStorage.getItem(WISHLIST_KEY)??sessionStorage.getItem(LEGACY_KEY)??initial;}catch{return fallback;}
}
function subscribe(listener:()=>void){
 listeners.add(listener);
 const onStorage=(e:StorageEvent)=>{if(e.key===null||e.key===WISHLIST_KEY||e.key===LEGACY_KEY)listener();};
 window.addEventListener("storage",onStorage);
 return ()=>{listeners.delete(listener);window.removeEventListener("storage",onStorage);};
}
function update(fn:(state:WishlistState)=>WishlistState){
 const old=parseWishlist(snapshot()),next=fn(old);
 if(next===old)return false;
 fallback=JSON.stringify(next);
 try{sessionStorage.setItem(WISHLIST_KEY,fallback);memoryOnly=false;}catch{memoryOnly=true;}
 // Keep the legacy array readable by earlier prototype revisions.
 try{sessionStorage.setItem(LEGACY_KEY,JSON.stringify(next.favorites));}catch{/* optional compatibility mirror */}
 listeners.forEach(fn=>fn());return true;
}
export function useDemoFavorites(){
 const state=parseWishlist(useSyncExternalStore(subscribe,snapshot,()=>initial));
 return {favorites:state.favorites,collections:state.collections,state,toggle:(id:string)=>update(s=>toggleFavorite(s,id)),create:(id:string,name:string)=>update(s=>createCollection(s,id,name)),move:(id:string,target:string|null)=>update(s=>moveFavorite(s,id,target)),removeCollection:(id:string)=>update(s=>deleteCollection(s,id))};
}
