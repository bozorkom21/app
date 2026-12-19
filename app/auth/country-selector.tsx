"use client";

import {useEffect,useRef,type RefObject} from "react";
import {countries,type Country} from "./countries";

type CountrySelectorProps={
 open:boolean;
 candidate:Country|null;
 triggerRef:RefObject<HTMLButtonElement|null>;
 onCandidate:(country:Country)=>void;
 onConfirm:()=>void;
 onDismiss:()=>void;
 recovery?:boolean;
};
export function CountrySelector({open,candidate,triggerRef,onCandidate,onConfirm,onDismiss,recovery=false}:CountrySelectorProps){
 const dialog=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
  const el=dialog.current;
  if(!el)return;
  if(open&&!el.open)el.showModal();
  else if(!open&&el.open)el.close();
 },[open]);
 return <dialog ref={dialog} className="auth-sheet" aria-labelledby="country-heading"
  onClose={()=>{if(dialog.current?.open)return;onDismiss();triggerRef.current?.focus();}}
  onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right||e.clientY>r.bottom)onDismiss();}}}>
  <div className="auth-sheet-body">
   <div className="auth-sheet-handle"/>
   <button className="auth-sheet-close auth-icon-button" aria-label="Close country selector" type="button" onClick={onDismiss}>×</button>
   <header className="auth-sheet-heading">
    <h2 id="country-heading">Select your country number</h2>
    <p>{recovery?"Choose a country code for the masked sample contact. No SMS will be sent.":"Select your country code so we can send you verification quickly."}</p>
   </header>
   <fieldset className="auth-country-list">
    <legend className="sr-only">Country code</legend>
    {countries.map(item=><label key={item.id} className={"auth-country-row"+(candidate?.id===item.id?" auth-country-selected":"")}>
     <input className="sr-only" type="radio" name="country" checked={candidate?.id===item.id} onChange={()=>onCandidate(item)}/>
     <span className="auth-flag" aria-hidden="true">{item.flag}</span><span className="flex-1">{item.name}</span><span>+{item.code}</span>
    </label>)}
   </fieldset>
   <footer className="auth-sheet-footer"><button type="button" className="auth-button auth-primary" disabled={!candidate} onClick={onConfirm}>{recovery?"Confirm country":"Checkout"}</button></footer>
  </div>
 </dialog>;
}
