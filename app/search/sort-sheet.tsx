"use client";
import {useEffect,useId,useRef,useState} from "react";
import {ShopIcon} from "../home/components/shop-icons";
import {DEFAULT_SORT,SORT_OPTIONS,sortLabel,type SortMode} from "../shared/sort-model";
type Props={applied:SortMode;count:number;onApply:(mode:SortMode)=>void};
export function SortSheet({applied,count,onApply}:Props){
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const heading=useId(),hint=useId(),radioName=useId();
 const [draft,setDraft]=useState<SortMode>(applied);
 useEffect(()=>{if(window.location.hash==="#sort"&&!dialog.current?.open)dialog.current?.showModal();},[]);
 function open(){setDraft(applied);if(!dialog.current?.open)dialog.current?.showModal();}
 function dismiss(){dialog.current?.close();}
 function closed(){
  if(window.location.hash==="#sort")window.history.replaceState(window.history.state,"",window.location.pathname+window.location.search);
  trigger.current?.focus();
 }
 function apply(){dismiss();onApply(draft);}
 return <>
  <button ref={trigger} type="button" className="filter-trigger sort-trigger" onClick={open} aria-haspopup="dialog" aria-label={"Sort products: "+sortLabel(applied)}><ShopIcon name="sort" size={20}/><span className="sort-trigger-label">{applied===DEFAULT_SORT?"Sort":sortLabel(applied)}</span></button>
  <dialog ref={dialog} className="filter-sheet sort-sheet" aria-labelledby={heading} aria-describedby={hint} onClose={closed} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();}}}>
   <form className="filter-sheet-form" onSubmit={e=>{e.preventDefault();apply();}}>
    <header className="filter-sheet-header"><span className="filter-handle" aria-hidden="true"/><div><h2 id={heading}>Sort products</h2><button type="button" className="filter-close" aria-label="Close sort options" onClick={dismiss}>×</button></div><p id={hint}>Choose the order of your current results. Filters stay unchanged.</p></header>
    <div className="filter-sheet-body">
     <fieldset className="sort-options"><legend className="sr-only">Sort order</legend>{SORT_OPTIONS.map(option=><label key={option.id} className="sort-option"><input type="radio" name={radioName} checked={draft===option.id} onChange={()=>setDraft(option.id)}/><span className="sort-option-copy"><strong>{option.label}</strong><span>{option.description}</span></span></label>)}</fieldset>
    </div>
    <footer className="filter-sheet-footer"><p className="filter-preview" role="status">{count} {count===1?"product":"products"} · {sortLabel(draft)}</p><div className="filter-actions"><button type="button" onClick={()=>setDraft(DEFAULT_SORT)}>Reset</button><button type="button" onClick={dismiss}>Cancel</button><button className="filter-apply" type="submit">Apply</button></div></footer>
   </form>
  </dialog>
 </>;
}
