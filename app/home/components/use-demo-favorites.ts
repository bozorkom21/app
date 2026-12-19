"use client";
import { useSyncExternalStore } from "react";

// Demo-only favorite IDs. Never store account or credential data.
const key="drops-demo-favorites-v1";
const initial='["nb-370"]';
let fallback=initial;
const listeners=new Set<()=>void>();
function snapshot(){
  try { return sessionStorage.getItem(key) ?? fallback; } catch { return fallback; }
}
function subscribe(listener:()=>void){
  listeners.add(listener);
  window.addEventListener("storage",listener);
  return ()=>{listeners.delete(listener);window.removeEventListener("storage",listener);};
}
function parse(value:string):string[]{
  try { const ids:unknown=JSON.parse(value);return Array.isArray(ids)?ids.filter((id):id is string=>typeof id==="string"):["nb-370"]; } catch { return ["nb-370"]; }
}
function toggle(id:string){
  const old=parse(snapshot());
  fallback=JSON.stringify(old.includes(id)?old.filter(v=>v!==id):[...old,id]);
  try { sessionStorage.setItem(key,fallback); } catch { /* storage may be disabled */ }
  listeners.forEach(listener=>listener());
}
export function useDemoFavorites(){
  const ids=parse(useSyncExternalStore(subscribe,snapshot,()=>initial));
  return {favorites:ids,toggle};
}
