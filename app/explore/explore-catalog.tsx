"use client";
import { useState } from "react";
import Link from "next/link";
import {SearchField} from "../search/search-field";
import { ProductCard } from "../home/components/product-card";
import { ShopImage } from "../home/components/shop-image";
import { ShopIcon } from "../home/components/shop-icons";
import { useDemoFavorites } from "../home/components/use-demo-favorites";
import { exploreBrands, sections } from "./data";

export function ExploreCatalog(){
  const [query,setQuery]=useState("");
  const [brand,setBrand]=useState<string|null>(null);
  const [expanded,setExpanded]=useState<string[]>([]);
  const {favorites,toggle}=useDemoFavorites();
  const term=query.trim().toLowerCase();
  const visible=sections.map(section=>({...section,items:section.items.filter(p=>(!brand||p.brandId===brand)&&(p.name+" "+p.brand).toLowerCase().includes(term))}));
  const count=new Set(visible.flatMap(s=>s.items.map(p=>p.id))).size;
  function reset(){setQuery("");setBrand(null);}
  return <>
    <SearchField id="explore-query" className="mx-4" value={query} onChange={setQuery} openHref="/search?from=explore" maxLength={512}/>
    <div className="category-entry-row px-4"><Link href="/categories?from=explore" className="category-entry-link">Browse categories<ShopIcon name="chevron" size={10}/></Link><Link href="/brands?from=explore" className="category-entry-link">All brands<ShopIcon name="chevron" size={10}/></Link><Link href="/new-arrivals?from=explore" className="category-entry-link">New arrivals<ShopIcon name="chevron" size={10}/></Link><Link href="/recently-viewed?from=explore" className="category-entry-link">Recently viewed<ShopIcon name="chevron" size={10}/></Link></div>
    <section className="explore-brands" aria-label="Brands">
      {exploreBrands.map(item=>item.id==="adidas"?<Link key={item.id} href="/store" className="home-brand explore-brand" aria-label="Open Adidas store demo">
        <ShopImage group={item.assetGroup} name={"brand-"+item.asset} width={60} height={60} variants={[60,120,180]} sizes="60px" className="home-brand-image"/>
        <span>{item.label}</span>
      </Link>:<button type="button" key={item.id} className="home-brand explore-brand" aria-pressed={brand===item.id} onClick={()=>setBrand(old=>old===item.id?null:item.id)}>
        <ShopImage group={item.assetGroup} name={"brand-"+item.asset} width={60} height={60} variants={[60,120,180]} sizes="60px" className="home-brand-image"/>
        <span>{item.label}</span>
      </button>)}
    </section>
    <p className="sr-only" role="status">{count} matching products</p>
    {count===0?<p className="home-empty px-4">No matching shoes in the demo catalog. <button type="button" onClick={reset}>Clear filters</button></p>:
      <div className="explore-sections">
        {visible.filter(section=>section.items.length>0).map(section=>{
          const isExpanded=expanded.includes(section.id);
          return <section className="explore-section" key={section.id} aria-labelledby={section.id+"-heading"}>
            <div className="explore-section-header px-4">
              <div className="explore-title"><h2 id={section.id+"-heading"}>{section.title}</h2>{"time" in section&&<span className="explore-timer" aria-label="Sample flash sale timer, not live">{section.time}</span>}</div>
              {section.id==="new-arrival"?<Link href="/new-arrivals?from=explore" className="arrival-see-all">See All<ShopIcon name="chevron" size={8}/></Link>:<button type="button" className="arrival-see-all" aria-expanded={isExpanded} aria-controls={section.id+"-products"} onClick={()=>setExpanded(old=>old.includes(section.id)?old.filter(id=>id!==section.id):[...old,section.id])}>{isExpanded?"Show Less":"See All"}<ShopIcon name="chevron" size={8}/></button>}
            </div>
            <div id={section.id+"-products"} className={"explore-products"+(isExpanded?" explore-expanded":"")} tabIndex={isExpanded?undefined:0} role="group" aria-label={section.title+" products"}>
              {section.items.map((p,index)=><ProductCard key={p.id+"-"+index} product={p} favorite={favorites.includes(p.id)} onFavorite={()=>toggle(p.id)} lazy={section.id!=="new-arrival"||index>1} imageSizes={isExpanded?"(max-width: 430px) calc((100vw - 44px) / 2), 193px":"172px"}/>)}
            </div>
          </section>;
        })}
      </div>}
  </>;
}
