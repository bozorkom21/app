"use client";
import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter,useSearchParams} from "next/navigation";
import {UiIcon} from "../../auth/icons";
import {ProductCard} from "../../home/components/product-card";
import {useDemoFavorites} from "../../home/components/use-demo-favorites";
import type {Product} from "../../home/data";
import {SearchField} from "../search-field";
import {RecentQueries} from "../recent-queries";
import {useRecentQueries} from "../../shared/use-recent-queries";
import {parseSearchOrigin,readSearchQuery,searchResultSummary,searchResultsRoute,searchRoute,searchProductRoute,type SearchOrigin} from "../../shared/search-model";

export function SearchResultsFlow({catalog}:{catalog:readonly Product[]}){
 const params=useSearchParams(),origin=parseSearchOrigin(params.get("from")),term=readSearchQuery(params.get("q"));
 return <ResultsContent key={origin+":"+term} catalog={catalog} origin={origin} term={term}/>;
}
function ResultsContent({catalog,origin,term}:{catalog:readonly Product[];origin:SearchOrigin;term:string}){
 const router=useRouter(),input=useRef<HTMLInputElement>(null);
 const [draft,setDraft]=useState(term),[notice,setNotice]=useState("");
 const {history,remember,remove,clear}=useRecentQueries(catalog);
 const {favorites,toggle}=useDemoFavorites();
 const {products,count}=searchResultSummary(catalog,term);
 function focusInput(){input.current?.focus();}
 function change(value:string){setDraft(value);setNotice("");}
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const q=readSearchQuery(draft);
  if(!q){router.push(searchRoute(origin));return;}
  remember(q);setDraft(q);
  if(q===term){setNotice("Results are up to date.");return;}
  router.push(searchResultsRoute(q,origin));
 }
 return <main className="shop-screen search-screen search-results-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="search-header px-4"><Link href={searchRoute(origin,term)} className="search-back" aria-label="Back to search"><UiIcon name="back"/></Link><h1>Search Results</h1><span className="search-header-spacer" aria-hidden="true"/></header>
  <div className="search-content px-4">
   <form role="search" onSubmit={submit}><SearchField id="results-query" value={draft} onChange={change} onClear={()=>{change("");focusInput();}} inputRef={input} onKeyDown={e=>{if(e.key==="Escape"){e.preventDefault();change("");focusInput();}}} describedBy="results-query-note" submit placeholder="Search products or brands"/></form>
   <p id="results-query-note" className="search-note results-query-note">Edit and submit to update results. The query is included in the page URL; do not enter personal information.</p>
   <p role="status" className="search-status">{notice}</p>
   {history.length>0&&!readSearchQuery(draft)&&<RecentQueries history={history} onChoose={value=>{change(value);focusInput();}} onRemove={value=>{remove(value);setNotice("Recent search removed.");focusInput();}} onClear={()=>{clear();setNotice("Recent searches cleared.");focusInput();}}/>}
   <section className="search-section" aria-labelledby="results-heading">
    <div className="search-section-header results-heading"><h2 id="results-heading" role="status">{count} {count===1?"result":"results"}{term&&<> for <span>“{term}”</span></>}</h2></div>
    {count>0?<div className="home-grid results-grid" aria-label="Matching products">{products.map((product,i)=><ProductCard key={product.id} product={product} productHref={searchProductRoute(product.id,term,origin,"results")} favorite={favorites.includes(product.id)} onFavorite={()=>toggle(product.id)} lazy={i>=4} imageSizes="(max-width:430px) calc((100vw - 44px) / 2), 193px"/>)}</div>:
     <p className="search-note results-empty">{term?"No matching products. Edit your query and search again.":"Enter a product name or brand to search."}</p>}
   </section>
   <p className="search-note search-privacy">Results are from the local demo catalog. Prices and images are from the supplied designs. Only matching submitted queries are saved in this tab.</p>
  </div>
 </main>;
}
