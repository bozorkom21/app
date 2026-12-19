"use client";
import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {UiIcon} from "../auth/icons";
import {BottomNav} from "../home/components/bottom-nav";
import {ShopIcon} from "../home/components/shop-icons";
import {useDemoFavorites} from "../home/components/use-demo-favorites";
import type {Product} from "../home/data";
import {CatalogProductGrid} from "../categories/[slug]/product-grid";
import {SearchField} from "../search/search-field";
import {FilterSheet} from "../search/filter-sheet";
import {SortSheet} from "../search/sort-sheet";
import {catalogMatches,parseSearchOrigin,readSearchQuery,searchBackRoute,type SearchOrigin} from "../shared/search-model";
import {activeFilterCount,applyFilters,emptyFilters,encodeFilters,priceCents,readFilters,withFilterToken,type FilterOptions,type FilterState} from "../shared/filter-model";
import {readSortMode,sortProducts,withSortMode,type SortMode} from "../shared/sort-model";
import {arrivalProductRoute,newArrivalsRoute} from "../shared/new-arrivals-model";

type Props={products:readonly Product[];filterOptions:FilterOptions};
export function NewArrivalsFlow(props:Props){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),term=readSearchQuery(params.get("q"));
 return <ArrivalsContent key={origin+":"+term} {...props} origin={origin} term={term} applied={readFilters(params.get("f"),props.filterOptions)} sort={readSortMode(params.get("sort"))}/>;
}
function ArrivalsContent({products,filterOptions,origin,term,applied,sort}:Props&{origin:SearchOrigin;term:string;applied:FilterState;sort:SortMode}){
 const router=useRouter(),input=useRef<HTMLInputElement>(null),grid=useRef<HTMLDivElement>(null);
 const [draft,setDraft]=useState(term);
 const {favorites,toggle}=useDemoFavorites();
 const base=term?catalogMatches(products,term):products;
 const filtered=applyFilters(base,applied,filterOptions),visible=sortProducts(filtered,sort,priceCents);
 const token=encodeFilters(applied),active=activeFilterCount(applied),backHref=searchBackRoute(origin);
 function route(query:string,filters:FilterState,mode:SortMode){return withSortMode(withFilterToken(newArrivalsRoute(origin,query),encodeFilters(filters)),mode);}
 function apply(next:FilterState){router.push(route(term,next,sort));}
 function applySort(next:SortMode){if(next!==sort)router.push(route(term,applied,next));}
 function runSearch(value:string){const query=readSearchQuery(value);setDraft(query);if(query!==term)router.push(route(query,applied,sort));}
 function clear(){runSearch("");input.current?.focus();}
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();runSearch(draft);}
 return <div className="shop-screen search-screen categories-screen arrivals-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4"><Link href={backHref} className="search-back" aria-label={"Back to "+(origin==="explore"?"Explore":"Home")}><UiIcon name="back"/></Link><h1>New Arrivals</h1><span className="search-header-spacer" aria-hidden="true"/></header>
  <main className="search-content category-content flex-1 px-4">
   <p className="arrivals-kicker">From the original collections</p>
   <p className="search-note arrivals-intro">Products shown under New Arrival in the supplied Home, Explore and Store designs. Actual arrival dates and stock are not confirmed.</p>
   <form role="search" aria-label="Search new arrivals" onSubmit={submit}>
    <SearchField id="arrivals-query" label="Search new arrivals" placeholder="Search new arrivals" value={draft} onChange={setDraft} onClear={clear} submit inputRef={input} describedBy="arrivals-hint" onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();clear();}else if(e.key==="ArrowDown"){e.preventDefault();grid.current?.querySelector<HTMLAnchorElement>("a")?.focus();}}}/>
   </form>
   <p id="arrivals-hint" className="search-note category-products-hint">Search only this collection. Submitted text appears in the URL; do not enter personal information.</p>
   {products.length>0&&<div className="catalog-controls"><FilterSheet applied={applied} options={filterOptions} products={base} onApply={apply}/><SortSheet applied={sort} count={visible.length} onApply={applySort}/></div>}
   <section className="search-section" aria-labelledby="arrivals-heading">
    <div className="search-section-header"><h2 id="arrivals-heading" role="status">{visible.length} {visible.length===1?"product":"products"}{(term||active>0)&&<> of {products.length}</>}</h2></div>
    {term&&<p className="search-note category-query-copy">Results for “{term}”</p>}
    <div ref={grid}>{visible.length?<CatalogProductGrid products={visible} favorites={favorites} onFavorite={toggle} label="New Arrival collection products" productHref={p=>withSortMode(withFilterToken(arrivalProductRoute(p.id,origin,term),token),sort)}/>:<div className="category-empty">
     <ShopIcon name="search" size={48}/>
     <h3>{!products.length?"No confirmed new arrivals":active>0&&base.length?"No products match these filters":"No matching products"}</h3>
     <p>{!products.length?"No products are confirmed in the supplied New Arrival collections.":active>0&&base.length?"Adjust or clear your filters to see products.":"Try another product name or brand in this collection."}</p>
     {active>0&&products.length>0&&<button type="button" onClick={()=>apply(emptyFilters())}>Clear filters</button>}
     {term&&products.length>0&&<button type="button" onClick={clear}>Clear search</button>}
     <Link className="search-empty-browse" href={backHref}>Back to browsing</Link>
    </div>}</div>
   </section>
   <p className="search-note category-note">Repeated products are counted once. Default order follows the source collections, not dates of arrival.</p>
  </main>
  <BottomNav active=""/>
 </div>;
}
