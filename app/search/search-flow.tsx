"use client";
import {useRef,useState,type FormEvent,type KeyboardEvent} from "react";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {UiIcon} from "../auth/icons";
import {ShopIcon} from "../home/components/shop-icons";
import {ShopImage} from "../home/components/shop-image";
import type {Product} from "../home/data";
import {SearchField} from "./search-field";
import {RecentQueries} from "./recent-queries";
import {catalogMatches,normalizeSearchQuery,parseSearchOrigin,searchBackRoute,searchSuggestions,readSearchQuery,searchResultsRoute,searchProductRoute,type SearchOrigin} from "../shared/search-model";
import {useRecentQueries} from "../shared/use-recent-queries";

type SearchBrand={id:string;label:string;asset:number};
type SearchProps={catalog:readonly Product[];brands:readonly SearchBrand[]};
export function SearchFlow(props:SearchProps){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),initial=readSearchQuery(params.get("q"));
 return <SearchContent key={origin+":"+initial} {...props} origin={origin} initial={initial}/>;
}
function SearchContent({catalog,brands,origin,initial}:SearchProps&{origin:SearchOrigin;initial:string}){
 const router=useRouter();
 const [query,setQuery]=useState(initial);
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
  if(count)remember(term);
  router.push(searchResultsRoute(term,origin));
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
    {suggestions.length?<ul className="search-suggestions" ref={list} onKeyDown={onListKey}>{suggestions.map((p,i)=><li key={p.id}><Link href={searchProductRoute(p.id,term,origin,"search")} prefetch={false} onClick={()=>remember(term)}>
     <ShopImage name={"product-"+p.asset} group={p.assetGroup} width={172} height={164} variants={[172,344,516]} sizes="56px" className="search-product-thumb" lazy={i>2}/>
     <span className="search-product-copy"><span className="search-product-brand">{p.brand}</span><strong>{p.name}</strong><span className="search-product-price">{p.price}</span></span><ShopIcon name="chevron" size={12}/>
    </Link></li>)}</ul>:<p className="search-note search-no-suggestion">No suggestions yet. Try another product name or brand.</p>}
    {count>suggestions.length&&<p className="search-note">Showing {suggestions.length} of {count} matches. Submit Search to see all results.</p>}
   </section>:<>
    <RecentQueries history={history} onChoose={choose} onRemove={value=>{remove(value);setNotice("Recent search removed.");focusInput();}} onClear={()=>{clear();setNotice("Recent searches cleared.");focusInput();}}/>
    <section className="search-section" aria-labelledby="search-brands-heading"><div className="search-section-header"><h2 id="search-brands-heading">Browse brands</h2></div>
     <div className="search-brand-grid">{brands.map(brand=><button type="button" key={brand.id} className="search-brand" onClick={()=>choose(brand.label)}><ShopImage name={"brand-"+brand.asset} width={60} height={60} variants={[60,120,180]} sizes="60px" className="home-brand-image"/><span>{brand.label}</span></button>)}</div>
    </section>
   </>}
   <p className="search-note search-privacy">Suggestions come from the local demo catalog. Only matching submitted queries are saved in this tab. Submitted query is included in the local page URL. Do not enter personal information. No search analytics or external search service is connected.</p>
  </div>
 </main>;
}
