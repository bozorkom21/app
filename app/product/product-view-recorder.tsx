"use client";
import {useEffect} from "react";
import {recordProductView} from "../shared/use-recently-viewed";

// Mounted only by the validated actual product page, never by cards, prefetch or design fixtures.
export function ProductViewRecorder({id}:{id:string}){
 useEffect(()=>{
  let recorded=false;
  function recordVisible(){
   if(recorded||document.visibilityState!=="visible")return;
   recorded=true;recordProductView(id);
  }
  recordVisible();
  document.addEventListener("visibilitychange",recordVisible);
  return ()=>document.removeEventListener("visibilitychange",recordVisible);
 },[id]);
 return null;
}
