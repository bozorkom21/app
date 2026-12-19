"use client";
import {useEffect,useId,useRef,useSyncExternalStore} from "react";
import {ShopIcon} from "../home/components/shop-icons";
import {DetailIcon} from "./icons";
import {isSpecificationsHash,specificationsHref,SPECIFICATION_SOURCE_LABELS,type Specification} from "../shared/specification-model";

function subscribe(listener:()=>void){
 window.addEventListener("hashchange",listener);window.addEventListener("popstate",listener);
 return ()=>{window.removeEventListener("hashchange",listener);window.removeEventListener("popstate",listener);};
}
const snapshot=()=>isSpecificationsHash(window.location.hash);
const serverSnapshot=()=>false;

export function SpecificationList({specification}:{specification:Specification}){
 const expanded=useSyncExternalStore(subscribe,snapshot,serverSnapshot),section=useRef<HTMLElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const contentId=useId(),headingId=useId();
 useEffect(()=>{if(expanded)section.current?.scrollIntoView({block:"start",behavior:"auto"});},[expanded]);
 function toggle(open:boolean){
  const current=window.location.pathname+window.location.search;
  const href=specificationsHref(current,open);
  if(href==="/explore")return;
  // An unrelated hash belongs to its own component, not this disclosure.
  if(!open&&!isSpecificationsHash(window.location.hash))return;
  window.history.replaceState(window.history.state,"",href);
  window.dispatchEvent(new Event("hashchange"));
  if(!open)trigger.current?.focus();
 }
 return <section ref={section} id="specifications" className="specification-section px-4" aria-labelledby={headingId}>
  <h2 id={headingId}><button ref={trigger} type="button" className="specification-trigger" aria-expanded={expanded} aria-controls={contentId} onClick={()=>toggle(!expanded)}><ShopIcon name="specifications" size={20}/><span>Product specifications</span><span className="specification-chevron" aria-hidden="true"><ShopIcon name="chevron" size={16}/></span></button></h2>
  <div id={contentId} hidden={!expanded} className="specification-content">
   <p className="specification-note">Information from the supplied demo designs only. Catalog labels and variant examples are not verified manufacturer specifications or live stock.</p>
   {specification.knownCount===0&&<p className="specification-empty" role="status">No confirmed product information.</p>}
   {specification.groups.map(group=>{
    const count=group.rows.filter(row=>row.status==="known").length;
    return <details key={group.id} className="specification-group" open={group.id==="catalog"}>
     <summary><span>{group.title}</span><span className="specification-summary-meta">{count?count+" documented":"Not supplied"}<span className="specification-chevron" aria-hidden="true"><ShopIcon name="chevron" size={14}/></span></span></summary>
     {count===0&&<div className="specification-empty">{group.id==="technical"?"No confirmed technical specifications were supplied.":"No documented information in this section."}</div>}
     <dl className="specification-rows">{group.rows.map(row=><div key={row.id} className="specification-row"><dt>{row.label}</dt><dd>{row.status==="known"?<><span>{row.value}</span><small>{SPECIFICATION_SOURCE_LABELS[row.source]}</small></>:<span className="specification-unknown">Not supplied</span>}</dd></div>)}</dl>
     {group.id==="variants"&&<p className="specification-note specification-group-note">Size system, conversions, full color range and availability are not confirmed. See Size guide for measurement information.</p>}
    </details>;
   })}
   <button type="button" className="specification-close" onClick={()=>toggle(false)}><DetailIcon name="back" size={20}/>Close specifications</button>
  </div>
 </section>;
}
