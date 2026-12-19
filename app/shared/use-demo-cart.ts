"use client";
import {useSyncExternalStore} from "react";
import {CART_STORAGE_KEY,addCartLine,parseCart,setCartQuantity,setCartSelected,selectAllCart,removeCartLine,type CartLine,type CartState} from "./cart-model";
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
function update(fn:(state:CartState)=>CartState|null):{ok:boolean;persisted:boolean}{
 const next=fn(parseCart(snapshot()));
 if(!next)return {ok:false,persisted:false};
 fallback=JSON.stringify(next);
 let persisted=false;
 try{window.sessionStorage.setItem(CART_STORAGE_KEY,fallback);memoryOnly=false;persisted=true;}catch{memoryOnly=true;}
 listeners.forEach(listener=>listener());
 return {ok:true,persisted};
}
export function addDemoCartLine(line:CartLine){return update(s=>addCartLine(s,line));}
export function changeDemoQuantity(key:string,quantity:number){return update(s=>setCartQuantity(s,key,quantity));}
export function changeDemoSelection(key:string,selected:boolean){return update(s=>setCartSelected(s,key,selected));}
export function changeDemoSelectAll(selected:boolean){return update(s=>selectAllCart(s,selected));}
export function deleteDemoCartLine(key:string){return update(s=>removeCartLine(s,key));}
export function useDemoCart(){return parseCart(useSyncExternalStore(subscribe,snapshot,()=>empty));}
