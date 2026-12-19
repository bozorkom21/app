"use client";
import {useSyncExternalStore} from "react";
import {CART_STORAGE_KEY,addCartLine,parseCart,type CartLine} from "./cart-model";
const empty="[]";
let fallback=empty,memoryOnly=false;
const listeners=new Set<()=>void>();
function snapshot(){
 if(memoryOnly)return fallback;
 try{return window.sessionStorage.getItem(CART_STORAGE_KEY)??empty;}catch{return fallback;}
}
function subscribe(listener:()=>void){
 listeners.add(listener);
 const onStorage=(event:StorageEvent)=>{if(event.key===CART_STORAGE_KEY||event.key===null)listener();};
 window.addEventListener("storage",onStorage);
 return ()=>{listeners.delete(listener);window.removeEventListener("storage",onStorage);};
}
export function addDemoCartLine(line:CartLine):{ok:boolean;persisted:boolean}{
 const next=addCartLine(parseCart(snapshot()),line);
 if(!next)return {ok:false,persisted:false};
 fallback=JSON.stringify(next);
 let persisted=false;
 try{window.sessionStorage.setItem(CART_STORAGE_KEY,fallback);memoryOnly=false;persisted=true;}catch{memoryOnly=true;}
 listeners.forEach(listener=>listener());
 return {ok:true,persisted};
}
export function useDemoCart(){return parseCart(useSyncExternalStore(subscribe,snapshot,()=>empty));}
