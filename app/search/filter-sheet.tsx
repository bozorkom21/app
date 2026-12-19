"use client";
import {useEffect,useId,useRef,useState} from "react";
import {ShopIcon} from "../home/components/shop-icons";
import type {Product} from "../home/data";
import {activeFilterCount,applyFilters,emptyFilters,toFilterDraft,toggleFilterValue,validateFilterDraft,type FilterOptions,type FilterState} from "../shared/filter-model";

type Props={applied:FilterState;options:FilterOptions;products:readonly Product[];onApply:(filters:FilterState)=>void};
export function FilterSheet({applied,options,products,onApply}:Props){
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null);
 const heading=useId(),hint=useId(),errorId=useId();
 const [draft,setDraft]=useState(()=>toFilterDraft(applied));
 const validation=validateFilterDraft(draft,options),preview=validation.filters?applyFilters(products,validation.filters,options).length:null;
 const active=activeFilterCount(applied);
 // A direct registry preview #filters opens the same native dialog.
 useEffect(()=>{if(window.location.hash==="#filters"&&!dialog.current?.open)dialog.current?.showModal();},[]);
 function open(){setDraft(toFilterDraft(applied));if(!dialog.current?.open)dialog.current?.showModal();}
 function dismiss(){dialog.current?.close();}
 function closed(){
  if(window.location.hash==="#filters")window.history.replaceState(window.history.state,"",window.location.pathname+window.location.search);
  trigger.current?.focus();
 }
 function reset(){setDraft(toFilterDraft(emptyFilters()));}
 function apply(){if(!validation.filters)return;dismiss();onApply(validation.filters);}
 return <>
  <div className="filter-toolbar"><button ref={trigger} type="button" className="filter-trigger" onClick={open} aria-haspopup="dialog"><ShopIcon name="filter" size={20}/>Filters{active>0&&<span aria-label={active+" active filter groups"}>{active}</span>}</button>{active>0&&<button type="button" className="filter-clear" onClick={()=>onApply(emptyFilters())}>Clear filters</button>}</div>
  <dialog ref={dialog} className="filter-sheet" aria-labelledby={heading} aria-describedby={hint} onClose={closed} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss();}}}>
   <form className="filter-sheet-form" onSubmit={e=>{e.preventDefault();apply();}}>
    <header className="filter-sheet-header"><span className="filter-handle" aria-hidden="true"/><div><h2 id={heading}>Filters</h2><button type="button" className="filter-close" aria-label="Close filters" onClick={dismiss}>×</button></div><p id={hint}>Filter the current catalog results. Changes apply only after confirmation.</p></header>
    <div className="filter-sheet-body">
     <fieldset><legend>Price range (USD)</legend>
      {options.price?<><p className="filter-help">Catalog range: ${options.price.min/100} – ${options.price.max/100}. Leave either bound empty for no limit.</p><div className="filter-price-fields">
       <label>Minimum<input type="text" inputMode="decimal" maxLength={10} value={draft.min} placeholder={(options.price.min/100).toFixed(2)} onChange={e=>setDraft(d=>({...d,min:e.target.value}))} aria-invalid={!!validation.error} aria-describedby={validation.error?errorId:undefined}/></label>
       <label>Maximum<input type="text" inputMode="decimal" maxLength={10} value={draft.max} placeholder={(options.price.max/100).toFixed(2)} onChange={e=>setDraft(d=>({...d,max:e.target.value}))} aria-invalid={!!validation.error} aria-describedby={validation.error?errorId:undefined}/></label>
      </div></>:<p className="filter-help">No confirmed prices.</p>}
     </fieldset>
     <fieldset><legend>Brand</legend><div className="filter-options">{options.brands.map(b=><label key={b.id}><input type="checkbox" checked={draft.brands.includes(b.id)} onChange={e=>setDraft(d=>({...d,brands:toggleFilterValue(d.brands,b.id,e.target.checked)}))}/>{b.label}</label>)}</div></fieldset>
     <fieldset><legend>Category</legend><div className="filter-options">{options.categories.map(c=><label key={c.id}><input type="checkbox" checked={draft.categories.includes(c.id)} onChange={e=>setDraft(d=>({...d,categories:toggleFilterValue(d.categories,c.id,e.target.checked)}))}/>{c.label}</label>)}</div><p className="filter-help">Categories may overlap.</p></fieldset>
     <fieldset><legend>Size</legend><div className="filter-sizes">{options.sizes.map(size=><label key={size}><input type="checkbox" checked={draft.sizes.includes(size)} onChange={e=>setDraft(d=>({...d,sizes:toggleFilterValue(d.sizes,size,e.target.checked)}))}/>{size}</label>)}</div><p className="filter-help">Only documented demo variants. Unknown sizes are excluded when size is selected. Not live stock.</p></fieldset>
    </div>
    <footer className="filter-sheet-footer">
     {validation.error&&<p id={errorId} role="alert" className="filter-error">{validation.error}</p>}
     <p role="status" className="filter-preview">{preview===null?"Check price range":preview+" "+(preview===1?"matching product":"matching products")}</p>
     <div className="filter-actions"><button type="button" onClick={reset}>Reset</button><button type="button" onClick={dismiss}>Cancel</button><button className="filter-apply" type="submit" disabled={!validation.filters}>Apply</button></div>
    </footer>
   </form>
  </dialog>
 </>;
}
