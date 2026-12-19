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
import {RECENTLY_VIEWED_LIMIT,recentlyViewedRoute,viewedProductRoute,viewedProducts} from "../shared/recently-viewed-model";
import {useRecentlyViewed} from "../shared/use-recently-viewed";

type Props={catalog:readonly Product[];filterOptions:FilterOptions};
export function RecentlyViewedFlow(props:Props){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),term=readSearchQuery(params.get("q"));
 return <ViewedContent key={origin+":"+term} {...props} origin={origin} term={term} applied={readFilters(params.get("f"),props.filterOptions)} sort={readSortMode(params.get("sort"))}/>;
}
function ViewedContent({catalog,filterOptions,origin,term,applied,sort}:Props&{origin:SearchOrigin;term:string;applied:FilterState;sort:SortMode}){
 const router=useRouter(),input=useRef<HTMLInputElement>(null),grid=useRef<HTMLDivElement>(null),heading=useRef<HTMLHeadingElement>(null);
 const [draft,setDraft]=useState(term),[notice,setNotice]=useState("");
 const {ready,history,remove,clear}=useRecentlyViewed(),{favorites,toggle}=useDemoFavorites();
 const products=viewedProducts(catalog,history);
 const matchedIds=term?new Set(catalogMatches(products,term).map(p=>p.id)):null;
 const base=matchedIds?products.filter(p=>matchedIds.has(p.id)):products;
 const filtered=applyFilters(base,applied,filterOptions),visible=sortProducts(filtered,sort,priceCents);
 const token=encodeFilters(applied),active=activeFilterCount(applied),backHref=searchBackRoute(origin);
 function route(query:string,filters:FilterState,mode:SortMode){return withSortMode(withFilterToken(recentlyViewedRoute(origin,query),encodeFilters(filters)),mode);}
 function apply(next:FilterState){router.push(route(term,next,sort));}
 function applySort(next:SortMode){if(next!==sort)router.push(route(term,applied,next));}
 function runSearch(value:string){const query=readSearchQuery(value);setDraft(query);if(query!==term)router.push(route(query,applied,sort));}
 function clearSearch(){runSearch("");input.current?.focus();}
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();runSearch(draft);}
 function removeProduct(id:string){remove(id);setNotice("Product removed from viewing history.");heading.current?.focus();}
 function clearHistory(){clear();setNotice("Viewing history cleared.");heading.current?.focus();}
 return <div className="shop-screen search-screen categories-screen viewed-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4"><Link href={backHref} className="search-back" aria-label={"Back to "+(origin==="explore"?"Explore":"Home")}><UiIcon name="back"/></Link><h1>Recently Viewed</h1><span className="search-header-spacer" aria-hidden="true"/></header>
  <main className="search-content category-content flex-1 px-4">
   <p className="search-note viewed-intro">Only products you open in this tab are saved here. Up to {RECENTLY_VIEWED_LIMIT} unique products, stored locally with no account or analytics.</p>
   <form role="search" aria-label="Search viewed products" onSubmit={submit}>
    <SearchField id="viewed-query" label="Search viewed products" placeholder="Search viewing history" value={draft} onChange={setDraft} onClear={clearSearch} submit inputRef={input} describedBy="viewed-hint" onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();clearSearch();}else if(e.key==="ArrowDown"){e.preventDefault();grid.current?.querySelector<HTMLAnchorElement>("a")?.focus();}}}/>
   </form>
   <p id="viewed-hint" className="search-note category-products-hint">Search only your viewed products. Submitted text appears in the URL; do not enter personal information.</p>
   {ready&&products.length>0&&<div className="catalog-controls"><FilterSheet applied={applied} options={filterOptions} products={base} onApply={apply}/><SortSheet applied={sort} count={visible.length} onApply={applySort}/></div>}
   <section className="search-section" aria-labelledby="viewed-heading" aria-busy={!ready}>
    <div className="search-section-header viewed-heading"><h2 ref={heading} tabIndex={-1} id="viewed-heading" role="status">{!ready?"Loading history…":<>{visible.length} {visible.length===1?"product":"products"}{(term||active>0)&&<> of {products.length}</>}</>}</h2>{ready&&products.length>0&&<button className="viewed-clear" type="button" onClick={clearHistory}>Clear all ({products.length})</button>}</div>
    <p className="sr-only" role="status">{notice}</p>
    {term&&ready&&<p className="search-note category-query-copy">Results for “{term}”</p>}
    <div ref={grid}>{!ready?<p className="search-note">Reading local history…</p>:visible.length?<CatalogProductGrid products={visible} favorites={favorites} onFavorite={toggle} onRemove={removeProduct} label="Recently viewed products" productHref={p=>withSortMode(withFilterToken(viewedProductRoute(p.id,origin,term),token),sort)}/>:<div className="category-empty">
     <ShopIcon name="search" size={48}/>
     <h3>{!products.length?"No recently viewed products":active>0&&base.length?"No products match these filters":"No matching products"}</h3>
     <p>{!products.length?"Open a product to see it here. Your history starts empty.":active>0&&base.length?"Adjust or clear your filters to see products.":"Try another product name or brand in your history."}</p>
     {active>0&&<button type="button" onClick={()=>apply(emptyFilters())}>Clear filters</button>}
     {term&&<button type="button" onClick={clearSearch}>Clear search</button>}
     <Link className="search-empty-browse" href={backHref}>Back to browsing</Link>
    </div>}</div>
   </section>
   <p className="search-note category-note">Default order is most recently opened first. Removing history does not remove products from your wishlist or cart.</p>
  </main>
  <BottomNav active=""/>
 </div>;
}
