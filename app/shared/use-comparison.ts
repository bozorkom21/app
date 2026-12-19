"use client";
import {useSyncExternalStore} from "react";
import {searchCatalog} from "../search/data";
import {COMPARISON_KEY,createComparisonStore,parseComparisonIds} from "./comparison-model";
const known=searchCatalog.map(p=>p.id),store=createComparisonStore(known,()=>window.sessionStorage);
function subscribe(listener:()=>void){
 const stop=store.subscribe(listener);
 const storage=(event:StorageEvent)=>{if(event.key===null||event.key===COMPARISON_KEY)listener();};
 window.addEventListener("storage",storage);return ()=>{stop();window.removeEventListener("storage",storage);};
}
export function useComparison(){
 const raw=useSyncExternalStore(subscribe,store.snapshot,()=>null);
 return {ready:raw!==null,ids:parseComparisonIds(raw,known),add:store.add,remove:store.remove,clear:store.clear};
}
