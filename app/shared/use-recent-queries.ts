"use client";
import {useSyncExternalStore} from "react";
import type {Product} from "../home/data";
import {SEARCH_HISTORY_KEY,parseRecentQueries,rememberSearch,removeRecentQuery} from "./search-model";
const empty="[]";
let fallback=empty,memoryOnly=false;
const listeners=new Set<()=>void>();
function snapshot(){
 if(memoryOnly)return fallback;
 try{return window.sessionStorage.getItem(SEARCH_HISTORY_KEY)??empty;}catch{return fallback;}
}
function subscribe(listener:()=>void){
 listeners.add(listener);
 const onStorage=(event:StorageEvent)=>{if(event.key===null||event.key===SEARCH_HISTORY_KEY)listener();};
 window.addEventListener("storage",onStorage);
 return ()=>{listeners.delete(listener);window.removeEventListener("storage",onStorage);};
}
function update(catalog:readonly Product[],fn:(old:readonly string[])=>string[]){
 const next=JSON.stringify(fn(parseRecentQueries(snapshot(),catalog)));
 fallback=next;
 try{window.sessionStorage.setItem(SEARCH_HISTORY_KEY,next);memoryOnly=false;}catch{memoryOnly=true;}
 listeners.forEach(listener=>listener());
}
export function useRecentQueries(catalog:readonly Product[]){
 const history=parseRecentQueries(useSyncExternalStore(subscribe,snapshot,()=>empty),catalog);
 return {history,remember:(query:string)=>update(catalog,old=>rememberSearch(old,query,catalog)),remove:(query:string)=>update(catalog,old=>removeRecentQuery(old,query)),clear:()=>update(catalog,()=>[])};
}
