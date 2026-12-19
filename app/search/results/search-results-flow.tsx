"use client";
import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {UiIcon} from "../../auth/icons";
import {ShopIcon} from "../../home/components/shop-icons";
import {ProductCard} from "../../home/components/product-card";
import {useDemoFavorites} from "../../home/components/use-demo-favorites";
import type {Product} from "../../home/data";
import {SearchField} from "../search-field";
import {RecentQueries} from "../recent-queries";
import {SearchEmptyState} from "../search-empty-state";
import {useRecentQueries} from "../../shared/use-recent-queries";
import {activeFilterCount,applyFilters,emptyFilters,encodeFilters,priceCents,readFilters,withFilterToken,type FilterOptions,type FilterState} from "../../shared/filter-model";
import {FilterSheet} from "../filter-sheet";
import {readSortMode,sortProducts,withSortMode,type SortMode} from "../../shared/sort-model";
import {SortSheet} from "../sort-sheet";
import {findBrand,brandMembers,brandDirectoryRoute,brandResultsRoute,brandProductRoute,type BrandEntry} from "../../shared/brand-model";
import {parseSearchOrigin,readSearchQuery,searchResultSummary,searchResultsRoute,searchRoute,searchProductRoute,resolveSearchResultsQuery,searchEmptyAlternatives,searchEmptyActions,type SearchBrand,type SearchOrigin} from "../../shared/search-model";

export function SearchResultsFlow({catalog,brands,allBrands,filterOptions}:{catalog:readonly Product[];brands:readonly SearchBrand[];allBrands:readonly BrandEntry[];filterOptions:FilterOptions}){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),brandId=params.get("brand"),selectedBrand=findBrand(allBrands,brandId),directoryQuery=readSearchQuery(params.get("bq"));
 if(brandId!==null&&!selectedBrand)return <main className="shop-screen search-screen mx-auto flex w-full flex-col bg-white text-drops-splash"><header className="search-header px-4"><Link href={brandDirectoryRoute(origin,directoryQuery)} className="search-back" aria-label="Back to brands"><UiIcon name="back"/></Link><h1>Brand not available</h1><span className="search-header-spacer" aria-hidden="true"/></header><div className="search-content px-4"><p className="search-note">This brand is not in the supplied demo catalog.</p><Link className="search-empty-browse" href={brandDirectoryRoute(origin,directoryQuery)}>Browse all brands</Link></div></main>;
 const term=selectedBrand?readSearchQuery(params.get("q")):resolveSearchResultsQuery(params.get("q"),params.get("state"));
 return <ResultsContent key={origin+":"+term+":"+(selectedBrand?.id??"")+":"+directoryQuery} catalog={catalog} brands={brands} origin={origin} term={term} selectedBrand={selectedBrand} directoryQuery={directoryQuery} filterOptions={filterOptions} applied={readFilters(params.get("f"),filterOptions)} sort={readSortMode(params.get("sort"))}/>;
}
function ResultsContent({catalog,brands,origin,term,selectedBrand,directoryQuery,filterOptions,applied,sort}:{catalog:readonly Product[];brands:readonly SearchBrand[];origin:SearchOrigin;term:string;selectedBrand?:BrandEntry;directoryQuery:string;filterOptions:FilterOptions;applied:FilterState;sort:SortMode}){
 const router=useRouter(),input=useRef<HTMLInputElement>(null);
 const [draft,setDraft]=useState(term),[notice,setNotice]=useState("");
 const {history,remember,remove,clear}=useRecentQueries(catalog);
 const {favorites,toggle}=useDemoFavorites();
 const scopedCatalog=selectedBrand?brandMembers(catalog,selectedBrand):catalog;
 const result=selectedBrand&&!term?{products:scopedCatalog,count:scopedCatalog.length}:searchResultSummary(scopedCatalog,term);
 const filtered=applyFilters(result.products,applied,filterOptions),products=sortProducts(filtered,sort,priceCents),count=products.length,token=encodeFilters(applied),active=activeFilterCount(applied);
 const currentRoute=selectedBrand?brandResultsRoute(selectedBrand.id,origin,term,directoryQuery):searchResultsRoute(term,origin);
 function apply(next:FilterState){router.push(withSortMode(withFilterToken(currentRoute,encodeFilters(next)),sort));}
 function applySort(next:SortMode){if(next!==sort)router.push(withSortMode(withFilterToken(currentRoute,token),next));}
 const alternatives=!selectedBrand&&result.count===0?searchEmptyAlternatives(catalog,brands,term):[];
 const actions=selectedBrand?{edit:brandDirectoryRoute(origin,directoryQuery),clear:brandResultsRoute(selectedBrand.id,origin,"",directoryQuery),browse:brandDirectoryRoute(origin,directoryQuery)}:searchEmptyActions(term,origin);
 function focusInput(){input.current?.focus();}
 function change(value:string){setDraft(value);setNotice("");}
 function editSearch(){input.current?.focus();input.current?.select();}
 function runSearch(value:string){
  const q=readSearchQuery(value);
  if(selectedBrand){setDraft(q);if(q!==term)router.push(withSortMode(withFilterToken(brandResultsRoute(selectedBrand.id,origin,q,directoryQuery),token),sort));else setNotice("Results are up to date.");return;}
  if(!q){router.push(searchRoute(origin));return;}
  remember(q);setDraft(q);
  if(q===term){setNotice("Results are up to date.");return;}
  router.push(withSortMode(withFilterToken(searchResultsRoute(q,origin),token),sort));
 }
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();runSearch(draft);}
 return <main className="shop-screen search-screen search-results-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4"><Link href={actions.edit} className="search-back" aria-label={selectedBrand?"Back to brands":"Back to search"}><UiIcon name="back"/></Link><h1>{selectedBrand?selectedBrand.label:"Search Results"}</h1><span className="search-header-spacer" aria-hidden="true"/></header>
  <div className="search-content px-4">
   <form role="search" onSubmit={submit}><SearchField id="results-query" value={draft} onChange={change} onClear={()=>{change("");focusInput();}} inputRef={input} onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();change("");focusInput();}}} describedBy="results-query-note" submit placeholder={selectedBrand?"Search within brand":"Search products or brands"} label={selectedBrand?"Search "+selectedBrand.label+" products":"Search products or brands"}/></form>
   <p id="results-query-note" className="search-note results-query-note">{selectedBrand?"Submit to search only this brand.":"Edit and submit to update results."} The query is included in the page URL; do not enter personal information.</p>
   <p role="status" className="search-status">{notice}</p>
   {!selectedBrand&&history.length>0&&!readSearchQuery(draft)&&<RecentQueries history={history} onChoose={value=>{change(value);focusInput();}} onRemove={value=>{remove(value);setNotice("Recent search removed.");focusInput();}} onClear={()=>{clear();setNotice("Recent searches cleared.");focusInput();}}/>}
   {(term||selectedBrand)&&<div className="catalog-controls"><FilterSheet applied={applied} options={filterOptions} products={result.products} onApply={apply}/><SortSheet applied={sort} count={count} onApply={applySort}/></div>}
   <section className="search-section" aria-labelledby="results-heading">
    <div className="search-section-header results-heading"><h2 id="results-heading" role="status">{count} {count===1?"result":"results"}{term&&<> for <span>“{term}”</span></>}</h2></div>
    {count>0?<div className="home-grid results-grid" aria-label="Matching products">{products.map((product,i)=><ProductCard key={product.id} product={product} productHref={withSortMode(withFilterToken(selectedBrand?brandProductRoute(product,selectedBrand,origin,term,directoryQuery):searchProductRoute(product.id,term,origin,"results"),token),sort)} favorite={favorites.includes(product.id)} onFavorite={()=>toggle(product.id)} lazy={i>=4} imageSizes="(max-width:430px) calc((100vw - 44px) / 2), 193px"/>)}</div>:
     active>0&&result.count>0?<div className="filter-zero"><ShopIcon name="search" size={48}/><p>No products match these filters.</p><button type="button" onClick={()=>apply(emptyFilters())}>Clear filters</button></div>:
     selectedBrand?<div className="results-empty"><p className="search-note">{selectedBrand.count===0?"No confirmed products in the demo catalog for this brand.":"No matching products within this brand."}</p>{term&&<Link className="search-empty-browse" href={withSortMode(withFilterToken(actions.clear,token),sort)}>Clear brand search</Link>}<Link className="search-empty-browse" href={actions.browse}>Browse all brands</Link></div>:
     term?<SearchEmptyState alternatives={alternatives} onEdit={editSearch} clearHref={actions.clear} browseHref={actions.browse} onChoose={runSearch}/>:<p className="search-note results-empty">Enter a product name or brand to search. <Link href={actions.clear}>Open search</Link></p>}
   </section>
   <p className="search-note search-privacy">Results are from the local demo catalog. Prices and images are from the supplied designs. {selectedBrand?"Brand searches do not change recent general searches.":"Only matching submitted queries are saved in this tab."}</p>
  </div>
 </main>;
}
