"use client";
import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {UiIcon} from "../../auth/icons";
import {ShopIcon} from "../../home/components/shop-icons";
import {BottomNav} from "../../home/components/bottom-nav";
import {useDemoFavorites} from "../../home/components/use-demo-favorites";
import type {Product} from "../../home/data";
import {SearchField} from "../../search/search-field";
import {categoryDirectoryRoute,categoryProductsRoute,type CategoryGroup} from "../../shared/category-model";
import {catalogMatches,parseSearchOrigin,readSearchQuery,type SearchOrigin} from "../../shared/search-model";
import {ProductGrid} from "./product-grid";
import {activeFilterCount,applyFilters,emptyFilters,encodeFilters,priceCents,readFilters,withFilterToken,type FilterOptions,type FilterState} from "../../shared/filter-model";
import {FilterSheet} from "../../search/filter-sheet";
import {readSortMode,sortProducts,withSortMode,type SortMode} from "../../shared/sort-model";
import {SortSheet} from "../../search/sort-sheet";

type Props={category:CategoryGroup;products:readonly Product[];filterOptions:FilterOptions};
export function CategoryProductsFlow(props:Props){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),term=readSearchQuery(params.get("q")),directoryQuery=readSearchQuery(params.get("cq"));
 return <CategoryProductsContent key={props.category.id+":"+origin+":"+term+":"+directoryQuery} {...props} origin={origin} term={term} directoryQuery={directoryQuery} applied={readFilters(params.get("f"),props.filterOptions)} sort={readSortMode(params.get("sort"))}/>;
}
function CategoryProductsContent({category,products,filterOptions,origin,term,directoryQuery,applied,sort}:Props&{origin:SearchOrigin;term:string;directoryQuery:string;applied:FilterState;sort:SortMode}){
 const router=useRouter(),input=useRef<HTMLInputElement>(null),grid=useRef<HTMLDivElement>(null);
 const [draft,setDraft]=useState(term);
 const {favorites,toggle}=useDemoFavorites();
 const base=term?catalogMatches(products,term):products;
 const filtered=applyFilters(base,applied,filterOptions),visible=sortProducts(filtered,sort,priceCents),token=encodeFilters(applied),active=activeFilterCount(applied);
 function apply(next:FilterState){router.push(withSortMode(withFilterToken(categoryProductsRoute(category.id,origin,term,directoryQuery),encodeFilters(next)),sort));}
 function applySort(next:SortMode){if(next!==sort)router.push(withSortMode(withFilterToken(categoryProductsRoute(category.id,origin,term,directoryQuery),token),next));}
 const backHref=categoryDirectoryRoute(origin,directoryQuery);
 function runSearch(value:string){
  const query=readSearchQuery(value);
  setDraft(query);
  if(query!==term)router.push(withSortMode(withFilterToken(categoryProductsRoute(category.id,origin,query,directoryQuery),token),sort));
 }
 function clear(){runSearch("");input.current?.focus();}
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();runSearch(draft);}
 return <div className="shop-screen search-screen categories-screen category-products-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4">
   <Link href={backHref} className="search-back" aria-label="Back to categories"><UiIcon name="back"/></Link>
   <h1>{category.label}</h1><span className="search-header-spacer" aria-hidden="true"/>
  </header>
  <main className="search-content category-content flex-1 px-4">
   <nav aria-label="Current category" className="category-context"><Link href={backHref}>Categories</Link><ShopIcon name="chevron" size={10}/><span aria-current="page">{category.label}</span></nav>
   <form role="search" aria-label={"Search "+category.label} onSubmit={submit}>
    <SearchField id="category-products-query" label={"Search "+category.label+" products"} placeholder="Search within category" value={draft} onChange={setDraft} onClear={clear} submit inputRef={input} describedBy="category-products-hint" onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();clear();}else if(e.key==="ArrowDown"){e.preventDefault();grid.current?.querySelector<HTMLAnchorElement>("a")?.focus();}}}/>
   </form>
   <p id="category-products-hint" className="search-note category-products-hint">Submit to search only this category. The submitted query is included in the page URL; do not enter personal information.</p>
   <div className="catalog-controls"><FilterSheet applied={applied} options={filterOptions} products={base} onApply={apply}/><SortSheet applied={sort} count={visible.length} onApply={applySort}/></div>
   <section className="search-section" aria-labelledby="category-products-heading">
    <div className="search-section-header category-products-heading"><h2 id="category-products-heading" role="status">{visible.length} {visible.length===1?"product":"products"}{(term||active>0)&&<> of {products.length}</>}</h2></div>
    {term&&<p className="search-note category-query-copy">Results for “{term}” in {category.label}</p>}
    <div ref={grid}>
     {visible.length?<ProductGrid products={visible} favorites={favorites} onFavorite={toggle} categoryId={category.id} origin={origin} query={term} directoryQuery={directoryQuery} filterToken={token} sort={sort}/>:<div className="category-empty">
      <ShopIcon name="search" size={48}/>
      <h3>{active>0&&base.length?"No products match these filters":term?"No matching products":"No confirmed products"}</h3>
      <p>{active>0&&base.length?"Adjust or clear your filters to see products.":term?"Try another product name or brand within this category.":"No confirmed catalog entries are available."}</p>
      {active>0&&<button type="button" onClick={()=>apply(emptyFilters())}>Clear filters</button>}
      {term&&<button type="button" onClick={clear}>Clear search</button>}
      <Link href={backHref}>Browse categories</Link>
     </div>}
    </div>
   </section>
   <p className="search-note category-note">Only supplied demo products with explicit category words in their titles are shown. Categories may overlap; no additional product attributes or stock are inferred.</p>
  </main>
  <BottomNav active=""/>
 </div>;
}
