"use client";
import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {UiIcon} from "../auth/icons";
import {ShopIcon} from "../home/components/shop-icons";
import {BottomNav} from "../home/components/bottom-nav";
import {SearchField} from "../search/search-field";
import {CategoryGrid} from "./category-grid";
import {categoryCoverage,filterCategories,type CategoryEntry} from "../shared/category-model";
import {normalizeSearchQuery,parseSearchOrigin,readSearchQuery,searchBackRoute,type SearchOrigin} from "../shared/search-model";

export function CategoriesFlow({categories,catalogSize}:{categories:readonly CategoryEntry[];catalogSize:number}){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),initial=readSearchQuery(params.get("q"));
 return <CategoriesContent key={origin+":"+initial} categories={categories} catalogSize={catalogSize} origin={origin} initial={initial}/>;
}
function CategoriesContent({categories,catalogSize,origin,initial}:{categories:readonly CategoryEntry[];catalogSize:number;origin:SearchOrigin;initial:string}){
 const [query,setQuery]=useState(initial);
 const input=useRef<HTMLInputElement>(null),grid=useRef<HTMLDivElement>(null);
 const visible=filterCategories(categories,normalizeSearchQuery(query));
 function clear(){setQuery("");input.current?.focus();}
 function focusFirst(){grid.current?.querySelector<HTMLAnchorElement>("a")?.focus();}
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();focusFirst();}
 return <div className="shop-screen search-screen categories-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4">
   <Link href={searchBackRoute(origin)} className="search-back" aria-label={"Back to "+(origin==="explore"?"Explore":"Home")}><UiIcon name="back"/></Link>
   <h1>Categories</h1><span className="search-header-spacer" aria-hidden="true"/>
  </header>
  <main className="search-content category-content flex-1 px-4">
   <form role="search" aria-label="Search categories" onSubmit={submit}>
    <SearchField id="category-query" label="Search categories" placeholder="Search categories" value={query} onChange={setQuery} onClear={clear} inputRef={input} describedBy="category-search-hint" onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();clear();}else if(e.key==="ArrowDown"){e.preventDefault();focusFirst();}}}/>
   </form>
   <p id="category-search-hint" className="sr-only">Filter by category name. Enter or Arrow Down moves to the first available category. Escape clears the search.</p>
   <section className="search-section" aria-labelledby="category-heading">
    <div className="search-section-header category-heading"><h2 id="category-heading">Browse categories</h2><span role="status" className="search-note">{visible.length} {visible.length===1?"category":"categories"}</span></div>
    <div ref={grid}>
     {visible.length?<CategoryGrid categories={visible} origin={origin} directoryQuery={normalizeSearchQuery(query)}/>:<div className="category-empty">
      <ShopIcon name="search" size={48}/>
      <h3>{categories.length?"No matching categories":"No categories available"}</h3>
      <p>{categories.length?"Try a different category name.":"No category labels can be confirmed from the local catalog."}</p>
      {categories.length>0&&<button type="button" onClick={clear}>Clear search</button>}
     </div>}
    </div>
   </section>
   <p className="search-note category-note">{categoryCoverage(categories)} of {catalogSize} demo products have an explicit category word in their supplied titles. Categories may overlap. Images show representative products, not additional inventory.</p>
   <p className="search-note category-note">Select a category to browse its confirmed products.</p>
  </main>
  <BottomNav active=""/>
 </div>;
}
