"use client";
import {useRef,useState,type FormEvent,type KeyboardEvent} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {UiIcon} from "../auth/icons";
import {ShopIcon} from "../home/components/shop-icons";
import {ShopImage} from "../home/components/shop-image";
import type {Product} from "../home/data";
import {SearchField} from "./search-field";
import {RecentQueries} from "./recent-queries";
import {catalogMatches,normalizeSearchQuery,parseSearchOrigin,searchBackRoute,searchSuggestions} from "../shared/search-model";
import {useRecentQueries} from "../shared/use-recent-queries";

type SearchBrand={id:string;label:string;asset:number};
export function SearchFlow({catalog,brands}:{catalog:readonly Product[];brands:readonly SearchBrand[]}){
 const origin=parseSearchOrigin(useSearchParams().get("from"));
 const [query,setQuery]=useState("");
 const [notice,setNotice]=useState("");
 const input=useRef<HTMLInputElement>(null),list=useRef<HTMLUListElement>(null);
 const {history,remember,remove,clear}=useRecentQueries(catalog);
 const term=normalizeSearchQuery(query),suggestions=searchSuggestions(catalog,term),count=catalogMatches(catalog,term).length;
 function change(value:string){setQuery(value);setNotice("");}
 function focusInput(){input.current?.focus();}
 function choose(value:string){change(value);focusInput();}
 function clearQuery(){change("");focusInput();}
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  if(!term){setNotice("Enter a product name or brand.");focusInput();return;}
  setQuery(term);
  if(count){remember(term);setNotice("Search saved. Choose a product suggestion to open its details.");}
  else setNotice("No matching product suggestions. Try another product name or brand.");
 }
 function links(){return Array.from(list.current?.querySelectorAll<HTMLAnchorElement>("a")??[]);}
 function onInputKey(e:KeyboardEvent<HTMLInputElement>){
  if(e.key==="ArrowDown"&&suggestions.length){e.preventDefault();links()[0]?.focus();}
  else if(e.key==="Escape"){e.preventDefault();clearQuery();}
 }
 function onListKey(e:KeyboardEvent<HTMLUListElement>){
  if(!["ArrowDown","ArrowUp","Escape","Home","End"].includes(e.key))return;
  const items=links(),index=items.indexOf(document.activeElement as HTMLAnchorElement);
  if(index<0)return;
  e.preventDefault();
  if(e.key==="Escape"||(e.key==="ArrowUp"&&index===0)){focusInput();return;}
  const next=e.key==="Home"?0:e.key==="End"?items.length-1:e.key==="ArrowUp"?index-1:Math.min(index+1,items.length-1);
  items[next]?.focus();
 }
 return <main className="shop-screen search-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4"><Link href={searchBackRoute(origin)} className="search-back" aria-label={"Back to "+(origin==="explore"?"Explore":"Home")}><UiIcon name="back"/></Link><h1>Search</h1><span aria-hidden="true" className="search-header-spacer"/></header>
  <div className="search-content px-4">
   <form role="search" onSubmit={submit}><SearchField id="catalog-search" value={query} onChange={change} onClear={clearQuery} inputRef={input} onKeyDown={onInputKey} describedBy="search-keyboard-hint" submit placeholder="Search products or brands"/></form>
   <p id="search-keyboard-hint" className="sr-only">Use Arrow Down to focus product suggestions, Enter to submit, or Escape to clear. In suggestions use arrow keys or Tab, Enter to open, Escape to return.</p>
   <p className="search-status" role="status">{notice}</p>
   {term?<section className="search-section" aria-labelledby="suggestions-heading">
    <div className="search-section-header"><h2 id="suggestions-heading">Product suggestions</h2><span className="search-note" aria-live="polite">{suggestions.length} shown</span></div>
    {suggestions.length?<ul className="search-suggestions" ref={list} onKeyDown={onListKey}>{suggestions.map((p,i)=><li key={p.id}><Link href={"/product/"+p.id} prefetch={false} onClick={()=>remember(term)}>
     <ShopImage name={"product-"+p.asset} group={p.assetGroup} width={172} height={164} variants={[172,344,516]} sizes="56px" className="search-product-thumb" lazy={i>2}/>
     <span className="search-product-copy"><span className="search-product-brand">{p.brand}</span><strong>{p.name}</strong><span className="search-product-price">{p.price}</span></span><ShopIcon name="chevron" size={12}/>
    </Link></li>)}</ul>:<p className="search-note search-no-suggestion">No suggestions yet. Try another product name or brand.</p>}
    {count>suggestions.length&&<p className="search-note">Showing the first {suggestions.length} catalog matches. Full results will be added in SCREEN 032.</p>}
   </section>:<>
    <RecentQueries history={history} onChoose={choose} onRemove={value=>{remove(value);setNotice("Recent search removed.");focusInput();}} onClear={()=>{clear();setNotice("Recent searches cleared.");focusInput();}}/>
    <section className="search-section" aria-labelledby="search-brands-heading"><div className="search-section-header"><h2 id="search-brands-heading">Browse brands</h2></div>
     <div className="search-brand-grid">{brands.map(brand=><button type="button" key={brand.id} className="search-brand" onClick={()=>choose(brand.label)}><ShopImage name={"brand-"+brand.asset} width={60} height={60} variants={[60,120,180]} sizes="60px" className="home-brand-image"/><span>{brand.label}</span></button>)}</div>
    </section>
   </>}
   <p className="search-note search-privacy">Suggestions come from the local demo catalog. Only matching submitted queries are saved in this tab. Do not enter personal information. No search analytics or external search service is connected.</p>
  </div>
 </main>;
}
