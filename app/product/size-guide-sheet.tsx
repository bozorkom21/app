"use client";
import {useEffect,useId,useImperativeHandle,useRef,type Ref} from "react";
import {ShopIcon} from "../home/components/shop-icons";
import {DetailIcon} from "./icons";
import {FOOT_MEASUREMENT_STEPS,isSizeGuideHash,sizeGuideHref,type SizeGuide} from "../shared/size-guide-model";

export type SizeGuideHandle={open:(invoker:HTMLButtonElement)=>void};
export function SizeGuideSheet({guide,title,openRef}:{guide:SizeGuide;title:string;openRef?:Ref<SizeGuideHandle>}){
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),returnFocus=useRef<HTMLButtonElement|null>(null);
 const heading=useId(),hint=useId(),sizesHeading=useId(),measureHeading=useId();
 function open(invoker:HTMLButtonElement){
  const node=dialog.current;if(!node||node.open)return;
  returnFocus.current=invoker;
  const href=sizeGuideHref(window.location.pathname+window.location.search,true);
  if(href!=="/explore")window.history.replaceState(window.history.state,"",href);
  node.showModal();
 }
 useImperativeHandle(openRef,()=>({open}));
 useEffect(()=>{
  const sync=()=>{const node=dialog.current;if(!node)return;
   if(isSizeGuideHash(window.location.hash)){if(!node.open){returnFocus.current=trigger.current;node.showModal();}}
   else if(node.open)node.close();
  };
  sync();window.addEventListener("hashchange",sync);window.addEventListener("popstate",sync);
  return ()=>{window.removeEventListener("hashchange",sync);window.removeEventListener("popstate",sync);};
 },[]);
 function close(){dialog.current?.close();}
 function closed(){
  if(isSizeGuideHash(window.location.hash)){
   const href=sizeGuideHref(window.location.pathname+window.location.search,false);
   if(href!=="/explore")window.history.replaceState(window.history.state,"",href);
  }
  const target=returnFocus.current;returnFocus.current=null;
  if(target?.isConnected&&!target.disabled&&(!target.closest("dialog")||target.closest("dialog")?.open))target.focus();else trigger.current?.focus();
 }
 return <>
  <div className="size-guide-entry-wrap px-4"><button ref={trigger} type="button" className="size-guide-entry" aria-haspopup="dialog" onClick={e=>open(e.currentTarget)}><ShopIcon name="ruler" size={20}/><span>Size guide</span><ShopIcon name="chevron" size={14}/></button></div>
  <dialog ref={dialog} className="add-cart-sheet size-guide-sheet" aria-labelledby={heading} aria-describedby={hint} onClose={closed} onClick={e=>{if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right)close();}}>
   <header className="size-guide-header"><div className="size-guide-handle" aria-hidden="true"/><div className="size-guide-title"><button type="button" aria-label="Close size guide" className="size-guide-back" onClick={close}><DetailIcon name="back"/></button><h2 id={heading}>Size guide</h2><span aria-hidden="true"/></div><p id={hint}>{title}</p></header>
   <div className="size-guide-body">
    <section aria-labelledby={sizesHeading}><h3 id={sizesHeading}>Documented sizes</h3>
     {guide.source==="none"?<div className="size-guide-empty"><ShopIcon name="ruler" size={32}/><p>No confirmed size information</p><span>The supplied designs do not include sizes for this product.</span></div>:<>
      <p>{guide.source==="variant-selector"?"Selectable labels in the supplied Add to Cart demo.":"Size shown in the supplied cart example only."}</p>
      <ul className="size-guide-labels" aria-label="Documented size labels">{guide.confirmed.map(size=><li key={size}>{size}</li>)}</ul>
      {guide.disabled.length>0&&<p className="size-guide-disabled">Disabled in the supplied selector: {guide.disabled.join(", ")}.</p>}
     </>}
     <p className="size-guide-note">These are source labels, not a complete size range or live stock. The sizing system is not confirmed.</p>
    </section>
    <section aria-labelledby={measureHeading}><h3 id={measureHeading}>How to measure your feet</h3>
     <ol className="size-guide-steps">{FOOT_MEASUREMENT_STEPS.map(step=><li key={step}>{step}</li>)}</ol>
     <p className="size-guide-note">A foot measurement alone cannot determine a size for this product.</p>
    </section>
    <section className="size-guide-limit"><h3>Size conversion unavailable</h3><p>No verified EU, US, UK or centimeter conversion chart or fit recommendation was supplied. Use a verified product-specific chart before choosing a size.</p></section>
   </div>
   <footer className="add-cart-submit size-guide-footer"><button type="button" onClick={close}>Done</button></footer>
  </dialog>
 </>;
}
