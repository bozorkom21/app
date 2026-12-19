"use client";
import { useState } from "react";
import Link from "next/link";
import {SearchField} from "../../search/search-field";
import { useDemoFavorites } from "./use-demo-favorites";
import { brands, products } from "../data";
import { ProductCard } from "./product-card";
import { ShopIcon } from "./shop-icons";
import { ShopImage } from "./shop-image";

export function HomeCatalog() {
  const [query,setQuery]=useState("");
  const [brand,setBrand]=useState<string|null>(null);
  const {favorites,toggle}=useDemoFavorites();
  const filtered=products.filter(p=>(!brand||p.brandId===brand)&& (p.name+" "+p.brand).toLowerCase().includes(query.trim().toLowerCase()));
  function reset(){setQuery("");setBrand(null);}
  return <>
    <SearchField id="home-query" className="mx-4" value={query} onChange={setQuery} openHref="/search?from=home" maxLength={512}/>
    <div className="category-entry-row px-4"><Link href="/categories?from=home" className="category-entry-link">Browse categories<ShopIcon name="chevron" size={10}/></Link><Link href="/brands?from=home" className="category-entry-link">All brands<ShopIcon name="chevron" size={10}/></Link><Link href="/new-arrivals?from=home" className="category-entry-link">New arrivals<ShopIcon name="chevron" size={10}/></Link><Link href="/recently-viewed?from=home" className="category-entry-link">Recently viewed<ShopIcon name="chevron" size={10}/></Link></div>
    <section aria-label="Brands" className="home-brands">
      {brands.map(item=>item.id==="adidas"?<Link key={item.id} href="/store" className="home-brand" aria-label="Open Adidas store demo">
        <ShopImage name={"brand-"+item.asset} width={60} height={60} variants={[60,120,180]} sizes="60px" className="home-brand-image"/>
        <span>{item.label}</span>
      </Link>:<button type="button" key={item.id} aria-pressed={brand===item.id} onClick={()=>setBrand(old=>old===item.id?null:item.id)} className="home-brand">
        <ShopImage name={"brand-"+item.asset} width={60} height={60} variants={[60,120,180]} sizes="60px" className="home-brand-image"/>
        <span>{item.label}</span>
      </button>)}
    </section>
    <section className="home-promo mx-4" aria-label="Year-End Sale, demonstration">
      <div className="promo-art" aria-hidden="true">
        <span className="promo-ring ring-1"/><span className="promo-ring ring-2"/><span className="promo-ring ring-3"/>
        <ShopImage name="banner-0" width={94} height={48} variants={[94,188,282]} sizes="94px" className="promo-shoe promo-shoe-0"/>
        <ShopImage name="banner-1" width={117} height={51} variants={[117,234,351]} sizes="117px" className="promo-shoe promo-shoe-1"/>
        <ShopImage name="banner-2" width={117} height={50} variants={[117,234,351]} sizes="117px" className="promo-shoe promo-shoe-2"/>
      </div>
      <div className="promo-copy"><h2>Year-End Sale</h2><p>Up To 90%</p><a href="#new-arrival" onClick={reset}>Shop Now</a></div>
    </section>
    <section id="new-arrival" className="home-arrivals px-4" aria-labelledby="arrival-heading">
      <div className="arrival-header flex items-center justify-between"><h2 id="arrival-heading">New Arrival</h2><Link href="/new-arrivals?from=home" className="arrival-see-all">See All<ShopIcon name="chevron" size={8}/></Link></div>
      <p role="status" className="sr-only">{filtered.length} products</p>
      {filtered.length===0?<p className="home-empty">No matching shoes. <button type="button" onClick={reset}>Clear filters</button></p>:<div className="home-grid">{filtered.map((p,i)=><ProductCard key={p.id} product={p} favorite={favorites.includes(p.id)} onFavorite={()=>toggle(p.id)} lazy={i>=2}/>)}</div>}
    </section>
  </>;
}
