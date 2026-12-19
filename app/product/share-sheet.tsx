"use client";
import {useEffect,useId,useRef,useState,useSyncExternalStore} from "react";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {DetailIcon} from "./icons";
import type {GalleryImage} from "../shared/product-gallery-model";
import {canonicalProductShare,copyProductShare,isShareHash,nativeProductShare,shareFeedbackMessage,shareSheetHref,type ShareFeedback} from "../shared/share-model";

const subscribeOrigin=()=>()=>{};
const getOrigin=()=>window.location.origin;
const serverOrigin=()=>"";
export function ShareSheet({id,title,canonicalPath,photo}:{id:string;title:string;canonicalPath:string;photo?:GalleryImage}){
 const origin=useSyncExternalStore(subscribeOrigin,getOrigin,serverOrigin);
 const payload=canonicalProductShare(origin,id,title,canonicalPath);
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),link=useRef<HTMLInputElement>(null);
 const generation=useRef(0),busy=useRef(false),previousHash=useRef("");
 const [feedback,setFeedback]=useState<ShareFeedback>({status:"idle"});
 const heading=useId(),description=useId(),linkId=useId();
 useEffect(()=>{
  const sync=()=>{const node=dialog.current;if(!node)return;
   if(isShareHash(window.location.hash)){if(!node.open){previousHash.current="";node.showModal();}}
   else if(node.open)node.close();
  };
  sync();window.addEventListener("hashchange",sync);window.addEventListener("popstate",sync);
  return ()=>{generation.current++;window.removeEventListener("hashchange",sync);window.removeEventListener("popstate",sync);};
 },[]);
 function replaceHash(open:boolean){
  const href=shareSheetHref(window.location.pathname+window.location.search,id,open,previousHash.current);
  if(!href)return;
  window.history.replaceState(window.history.state,"",href);
  window.dispatchEvent(new Event("hashchange"));
 }
 function open(){
  const node=dialog.current;if(!node||node.open)return;
  previousHash.current=window.location.hash;generation.current++;busy.current=false;setFeedback({status:"idle"});
  node.showModal();replaceHash(true);
 }
 function close(){dialog.current?.close();}
 function closed(){
  generation.current++;busy.current=false;setFeedback({status:"idle"});
  if(isShareHash(window.location.hash))replaceHash(false);
  previousHash.current="";trigger.current?.focus();
 }
 function current(token:number){return token===generation.current&&!!dialog.current?.open;}
 async function nativeShare(){
  if(!payload||busy.current||!dialog.current?.open)return;
  busy.current=true;const token=generation.current;setFeedback({status:"busy"});
  const result=await nativeProductShare(payload,typeof navigator.share==="function"?data=>navigator.share(data):undefined,typeof navigator.canShare==="function"?data=>navigator.canShare(data):undefined);
  if(current(token)){busy.current=false;setFeedback(result);}
 }
 function legacyCopy(value:string){
  const input=link.current;if(!input||input.value!==value||!dialog.current?.open)return false;
  input.focus();input.select();input.setSelectionRange(0,input.value.length);
  return typeof document.execCommand==="function"&&document.execCommand("copy");
 }
 async function copy(){
  if(!payload||busy.current||!dialog.current?.open)return;
  busy.current=true;const token=generation.current;setFeedback({status:"busy"});
  // Browser clipboard access may be restricted in insecure contexts.
  let write:((value:string)=>Promise<void>)|undefined;
  try{if(typeof navigator.clipboard?.writeText==="function")write=value=>navigator.clipboard.writeText(value);}catch{/* manual fallback */}
  const result=await copyProductShare(payload.url,write,legacyCopy,()=>current(token));
  if(current(token)){
   busy.current=false;setFeedback(result);
   if(result.status!=="success"){link.current?.focus();link.current?.select();}
  }
 }
 return <>
  <button ref={trigger} type="button" className="detail-header-button" aria-label="Share product" aria-haspopup="dialog" onClick={open}><ShopIcon name="share" size={22}/></button>
  <dialog ref={dialog} className="add-cart-sheet product-share-sheet" aria-labelledby={heading} aria-describedby={description} onClose={closed} onClick={e=>{if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right)close();}}>
   <header className="size-guide-header"><div className="size-guide-handle" aria-hidden="true"/><div className="size-guide-title"><button type="button" className="size-guide-back" aria-label="Close product share" onClick={close}><DetailIcon name="back"/></button><h2 id={heading}>Share product</h2><span aria-hidden="true"/></div></header>
   <div className="add-cart-scroll product-share-body">
    <div className="product-share-card">{photo&&<ShopImage group={photo.group} name={photo.name} width={photo.width} height={photo.height} variants={photo.variants} sizes="80px" alt="" className="product-share-photo"/>}<strong>{title}</strong></div>
    <p id={description} className="product-share-note">Share a clean link to this product. Your search, filters and browsing history are not included.</p>
    <label className="product-share-label" htmlFor={linkId}>Product link</label>
    <input ref={link} id={linkId} className="product-share-link" type="text" readOnly value={payload?.url??""} onFocus={e=>e.currentTarget.select()} autoComplete="off" spellCheck={false} placeholder="Link unavailable"/>
    <button type="button" className="product-share-copy" disabled={!payload||feedback.status==="busy"} onClick={()=>void copy()}><ShopIcon name="copy" size={20}/>Copy link</button>
    <p className="product-share-status" role="status" aria-live="polite">{payload?shareFeedbackMessage(feedback):"A valid HTTP or HTTPS app address is required to share this product."}</p>
   </div>
   <footer className="add-cart-submit product-share-footer"><button type="button" disabled={!payload||feedback.status==="busy"} onClick={()=>void nativeShare()}><ShopIcon name="share" size={20}/>Share using device</button><button type="button" className="product-share-done" onClick={close}>Done</button></footer>
  </dialog>
 </>;
}
