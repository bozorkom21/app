"use client";
import { useEffect,useRef,useState } from "react";
import Link from "next/link";
import { ProductCard } from "../home/components/product-card";
import { ShopImage } from "../home/components/shop-image";
import { ShopIcon } from "../home/components/shop-icons";
import { useDemoFavorites } from "../home/components/use-demo-favorites";
import { categories,storeProducts,storeSections } from "./data";
import { StoreIcon } from "./icons";

type Tab="Store"|"Product"|"Kategori";
const tabs:Tab[]=["Store","Product","Kategori"];
const socials=[["WhatsApp","◉"],["Instagram","◎"],["Facebook","f"],["TikTok","♪"],["More","•••"]] as const;

function StoreRating(){return <div className="store-rating"><span className="store-star" aria-hidden="true">★</span><span>4.9</span><span className="rating-divider"/><span>10249 sold</span></div>}

export function StoreFlow({originalShare=false}:{originalShare?:boolean}){
  const [tab,setTab]=useState<Tab>(originalShare?"Kategori":"Store");
  const [query,setQuery]=useState("");
  const [category,setCategory]=useState<string|null>(null);
  const [expanded,setExpanded]=useState<string[]>([]);
  const [claimed,setClaimed]=useState(false);
  const [share,setShare]=useState(originalShare);
  const [notice,setNotice]=useState("");
  const [shareNotice,setShareNotice]=useState("");
  const [shareUrl,setShareUrl]=useState("");
  const dialog=useRef<HTMLDialogElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const {favorites,toggle}=useDemoFavorites();
  const term=query.trim().toLowerCase();
  const match=(name:string)=>name.toLowerCase().includes(term);
  const matches=storeProducts.filter(p=>match(p.name));
  const visibleProducts=category==="running"?matches.filter(p=>p.id==="adidas-duramo"):category?[]:matches;
  const visibleSections=storeSections.map(s=>({...s,items:s.items.filter(p=>match(p.name))})).filter(s=>s.items.length);
  useEffect(()=>{
    const el=dialog.current;
    if(!el)return;
    if(share&&!el.open)el.showModal();
    else if(!share&&el.open)el.close();
  },[share]);
  function openShare(){setShareUrl(new URL("/store",window.location.origin).href);setShareNotice("");setShare(true);}
  function closeShare(){setShare(false);trigger.current?.focus();}
  function actualUrl(){return shareUrl||new URL("/store",window.location.origin).href;}
  async function copy(){
    const url=actualUrl();
    try { await navigator.clipboard.writeText(url);setShareNotice("Link copied."); }
    catch { setShareUrl(url);setShareNotice("Clipboard unavailable. Select and copy the link manually."); }
  }
  async function nativeShare(){
    if(!navigator.share){await copy();return;}
    try{await navigator.share({title:"DROPS — Adidas store demo",url:actualUrl()});}
    catch(e){if(!(e instanceof DOMException&&e.name==="AbortError"))setShareNotice("Sharing unavailable. Copy the link instead.");}
  }
  function selectTab(next:Tab){setTab(next);setCategory(null);setNotice("");}
  return <main className="shop-screen store-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
    <header className="store-search-row px-4">
      <Link href="/explore" className="store-back" aria-label="Back to Explore"><StoreIcon name="back"/></Link>
      <div className="home-search"><ShopIcon name="search" size={20}/><label htmlFor="store-query" className="sr-only">Search store products</label><input id="store-query" type="search" placeholder="What are you looking for?" value={query} onChange={e=>{setQuery(e.target.value);if(tab==="Kategori"){setTab("Product");setCategory(null);}}} autoComplete="off"/></div>
    </header>
    <section className="store-profile px-4" aria-label="Demo store">
      <ShopImage name="brand-0" width={48} height={48} variants={[60,120,180]} sizes="48px" className="store-logo"/>
      <div className="store-profile-copy"><h1>Adidas Official Store</h1><StoreRating/></div>
      <div className="store-profile-actions"><button ref={trigger} type="button" aria-label="Share store" aria-haspopup="dialog" onClick={openShare}><StoreIcon name="share" size={16}/></button><Link href="/message/context/store/adidas" aria-label="Open Adidas message demo"><ShopIcon name="message" size={16}/></Link></div>
    </section>
    <nav className="store-tabs px-4" aria-label="Store sections">{tabs.map(t=><button key={t} type="button" aria-pressed={t===tab} onClick={()=>selectTab(t)}>{t}</button>)}</nav>
    <div className="store-body">
      {tab==="Store"&&<>
        {!term&&<section className="store-coupon-section px-4" aria-label="Sample discount">
          <div className="store-coupon"><div className="coupon-top"><div><h2>Discount $50</h2><p>Minimum purchase of $149</p><p className="coupon-expiry"><StoreIcon name="clock" size={16}/>Expires in 2 days</p></div><button type="button" onClick={()=>{setClaimed(true);setNotice("Demo coupon selected. No real discount has been applied.");}} disabled={claimed}>{claimed?"Claimed":"Klaim"}</button></div><div className="coupon-terms"><span>Terms and conditions</span> apply for eligible products</div></div>
          <div className="coupon-dots" aria-hidden="true"><span/><span/><span/></div>
          {notice&&<p className="store-notice" role="status">{notice}</p>}
        </section>}
        <p className="sr-only" role="status">{matches.length} matching demo products</p>
        {!visibleSections.length&&<p className="home-empty px-4">No matching shoes. <button type="button" onClick={()=>setQuery("")}>Clear search</button></p>}
        {visibleSections.map(s=>{const open=expanded.includes(s.id);return <section key={s.id} className="store-product-section" aria-labelledby={s.id+"-title"}>
          <div className="explore-section-header px-4"><div className="explore-title"><h2 id={s.id+"-title"}>{s.title}</h2>{"time" in s&&<span className="explore-timer" aria-label="Sample sale timer, not live">{s.time}</span>}</div><button className="arrival-see-all" type="button" aria-expanded={open} aria-controls={s.id+"-items"} onClick={()=>setExpanded(old=>open?old.filter(id=>id!==s.id):[...old,s.id])}>{open?"Show Less":"See All"}<ShopIcon name="chevron" size={8}/></button></div>
          <div id={s.id+"-items"} className={"explore-products"+(open?" explore-expanded":"")} role="group" aria-label={s.title+" products"} tabIndex={open?undefined:0}>{s.items.map(p=><ProductCard key={p.id} product={p} favorite={favorites.includes(p.id)} onFavorite={()=>toggle(p.id)} lazy={s.id!=="store-new"} imageSizes={open?"(max-width:430px) calc((100vw - 44px)/2), 193px":"172px"} showBrand={false}/>)}</div>
        </section>})}
      </>}
      {tab==="Product"&&<section className="px-4" aria-label="Store product list">
        {category&&<p className="store-category-filter">{categories.find(c=>c.id===category)?.name} <button type="button" onClick={()=>setCategory(null)}>Clear category</button></p>}
        <p className="sr-only" role="status">{visibleProducts.length} matching demo products</p>
        {visibleProducts.length?<div className="home-grid">{visibleProducts.map((p,i)=><ProductCard key={p.id} product={p} favorite={favorites.includes(p.id)} onFavorite={()=>toggle(p.id)} lazy={i>=2} showBrand={false}/>)}</div>:<p className="home-empty">No verified sample products in this selection. <button type="button" onClick={()=>{setCategory(null);setQuery("");}}>Clear filters</button></p>}
      </section>}
      {tab==="Kategori"&&<section className="store-categories px-4" aria-label="Store categories">{categories.map(c=><button type="button" key={c.id} className="store-category" onClick={()=>{setCategory(c.id);setQuery("");setTab("Product");}}><ShopImage group="store" name={"category-"+c.asset} width={44} height={44} variants={[44,88,132]} sizes="44px" className="category-image"/><span><strong>{c.name}</strong><small>{c.count} Product</small></span><ShopIcon name="chevron" size={12}/></button>)}</section>}
    </div>
    <p className="store-demo-note px-4">Demo catalog · no real store, sale or purchase.</p>
    <nav className="store-return px-4" aria-label="Return to catalog"><Link href="/home">Home</Link><Link href="/explore">Explore</Link></nav>
    <dialog ref={dialog} className="store-share-sheet" aria-labelledby="store-share-title" onClose={closeShare} onCancel={()=>setShare(false)} onClick={e=>{if(e.target===e.currentTarget&&e.clientY<e.currentTarget.getBoundingClientRect().top)closeShare();}}>
      <div className="share-handle"/><button type="button" className="share-close" onClick={closeShare} aria-label="Close share dialog">×</button>
      <div className="share-store-card"><ShopImage group="store" name="logo" width={120} height={120} variants={[120,240,360]} sizes="120px" className="share-logo"/><strong>{originalShare?"Nike Official Store":"Adidas Official Store"}</strong><StoreRating/></div>
      <h2 id="store-share-title">Want share this store?</h2><p className="share-description">Share this store with your friends easily.</p>
      <div className="share-link"><input aria-label="Store link" readOnly value={shareUrl||(originalShare?"https://drops.com/adidasin…":"/store")} onFocus={e=>e.target.select()}/><button type="button" onClick={copy}><StoreIcon name="copy" size={16}/>Copy this link</button></div>
      <div className="share-socials">{socials.map(([label,mark])=><button key={label} type="button" onClick={()=>label==="More"?void nativeShare():setShareNotice(label+" direct sharing is not connected. Use Copy this link or More.")}><span className={"share-social-icon social-"+label.toLowerCase()} aria-hidden="true">{mark}</span><span>{label}</span></button>)}</div>
      <p className="share-status" role="status">{shareNotice||(originalShare?"Original design preview: inconsistent Nike label retained.":"Demo link · no account or commercial data shared.")}</p>
    </dialog>
  </main>;
}
