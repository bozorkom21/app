"use client";
import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {UiIcon} from "../auth/icons";
import {ShopIcon} from "../home/components/shop-icons";
import {BottomNav} from "../home/components/bottom-nav";
import {SearchField} from "../search/search-field";
import {BrandGrid} from "./brand-grid";
import {brandDirectorySummary,filterBrands,type BrandEntry} from "../shared/brand-model";
import {readSearchQuery,parseSearchOrigin,searchBackRoute,type SearchOrigin} from "../shared/search-model";

export function BrandsFlow({brands}:{brands:readonly BrandEntry[]}){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),initial=readSearchQuery(params.get("q"));
 return <BrandsContent key={origin+":"+initial} brands={brands} origin={origin} initial={initial}/>;
}
function BrandsContent({brands,origin,initial}:{brands:readonly BrandEntry[];origin:SearchOrigin;initial:string}){
 const [query,setQuery]=useState(initial);
 const input=useRef<HTMLInputElement>(null),grid=useRef<HTMLDivElement>(null);
 const term=readSearchQuery(query),visible=filterBrands(brands,term),summary=brandDirectorySummary(visible);
 function clear(){setQuery("");input.current?.focus();}
 function focusFirst(){grid.current?.querySelector<HTMLAnchorElement>("a")?.focus();}
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();focusFirst();}
 return <div className="shop-screen search-screen brands-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4"><Link href={searchBackRoute(origin)} className="search-back" aria-label={"Back to "+(origin==="explore"?"Explore":"Home")}><UiIcon name="back"/></Link><h1>All Brands</h1><span className="search-header-spacer" aria-hidden="true"/></header>
  <main className="search-content brands-content flex-1 px-4">
   <form role="search" aria-label="Search brands" onSubmit={submit}><SearchField id="brands-query" label="Search brands" placeholder="Search brands" value={query} onChange={setQuery} onClear={clear} inputRef={input} describedBy="brands-hint" onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();clear();}else if(e.key==="ArrowDown"){e.preventDefault();focusFirst();}}}/></form>
   <p id="brands-hint" className="sr-only">Filter by brand name. Enter or Arrow Down focuses the first brand with products. Escape clears search. Brands marked logo only have no product link.</p>
   <section className="search-section" aria-labelledby="brands-heading">
    <div className="search-section-header"><h2 id="brands-heading">Browse A–Z</h2><span className="search-note" role="status">{summary.brands} {summary.brands===1?"brand":"brands"}</span></div>
    <p className="search-note brands-summary">{summary.withProducts} with products · {summary.logoOnly} logo only · {summary.products} unique catalog products</p>
    <div ref={grid}>{visible.length?<BrandGrid brands={visible} origin={origin} directoryQuery={term}/>:<div className="brands-empty"><ShopIcon name="search" size={48}/><h3>{brands.length?"No matching brands":"No brands available"}</h3><p>{brands.length?"Try a different brand name.":"No original logo entries are available."}</p>{brands.length>0&&<button type="button" onClick={clear}>Clear search</button>}</div>}</div>
   </section>
   <p className="search-note brands-note">Logos and names come from the supplied DROPS designs. Counts are unique products in this demo catalog, not real inventory. Logo-only brands do not have confirmed product entries. No official store or brand affiliation is implied.</p>
  </main>
  <BottomNav active=""/>
 </div>;
}
