"use client";
import {useSyncExternalStore} from "react";
import {searchCatalog} from "../search/data";
import {createViewedStore,parseViewedIds,RECENTLY_VIEWED_KEY} from "./recently-viewed-model";

const knownIds=searchCatalog.map(p=>p.id);
const store=createViewedStore(knownIds,()=>window.sessionStorage);
function subscribe(listener:()=>void){
 const unsubscribe=store.subscribe(listener);
 const onStorage=(event:StorageEvent)=>{if(event.key===null||event.key===RECENTLY_VIEWED_KEY)listener();};
 window.addEventListener("storage",onStorage);
 return ()=>{unsubscribe();window.removeEventListener("storage",onStorage);};
}
export function recordProductView(id:string){store.record(id);}
export function useRecentlyViewed(){
 const raw=useSyncExternalStore(subscribe,store.snapshot,()=>null);
 return {ready:raw!==null,history:parseViewedIds(raw,knownIds),remove:store.remove,clear:store.clear};
}
