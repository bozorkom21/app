"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {useRef,useState} from "react";
import {BottomNav} from "../home/components/bottom-nav";
import {ProductCard} from "../home/components/product-card";
import {ShopIcon} from "../home/components/shop-icons";
import {useDemoFavorites} from "../home/components/use-demo-favorites";
import {ProductBackLink,DefaultProductBack} from "../product/product-back-link";
import {COMPARISON_LIMIT,type ComparisonItem} from "../shared/comparison-model";
import {useComparison} from "../shared/use-comparison";
import {compareOriginHref,comparisonProductHref} from "./comparison-context";
import {ComparisonTable} from "./comparison-table";
export function ComparisonFlow({catalog}:{catalog:readonly ComparisonItem[]}){
 const params=useSearchParams(),{ready,ids,add,remove,clear}=useComparison(),{favorites,toggle}=useDemoFavorites();
 const [notice,setNotice]=useState(""),[picker,setPicker]=useState(false),heading=useRef<HTMLHeadingElement>(null);
 const known=catalog.map(item=>item.product.id),anchor=params.get("product"),origin=compareOriginHref(params,known);
 const items=ids.flatMap(id=>{const item=catalog.find(i=>i.product.id===id);return item?[item]:[];});
 const available=catalog.filter(item=>!ids.includes(item.product.id)),full=items.length>=COMPARISON_LIMIT;
 const href=(id:string)=>comparisonProductHref(id,params,known);
 function addItem(id:string){const result=add(id);setNotice(result.status==="added"?(result.persisted?"Product added.":"Product added in memory; storage unavailable."):result.status==="limit"?"Comparison is full.":result.status==="duplicate"?"Product already selected.":"Unknown product.");}
 function removeItem(id:string){setNotice(remove(id)?"Product removed.":"Product removed in memory; storage unavailable.");heading.current?.focus();}
 function clearAll(){setNotice(clear()?"Comparison cleared.":"Comparison cleared in memory; storage unavailable.");heading.current?.focus();}
 return <div className="shop-screen compare-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="detail-header px-4">{origin&&anchor?<ProductBackLink returnToProductId={anchor}/>:<DefaultProductBack/>}<h1>Compare products</h1><span className="detail-header-button" aria-hidden="true"/></header>
  <main className="compare-main flex-1 px-4">
   <p className="comparison-note">Compare up to four catalog products. Source labels and sample ratings are not verified live specifications or stock.</p>
   <div className="comparison-heading"><h2 ref={heading} tabIndex={-1}>{ready?items.length+" / "+COMPARISON_LIMIT+" products":"Loading comparison…"}</h2>{ready&&items.length>0&&<button type="button" onClick={clearAll}>Clear all</button>}</div>
   <p className="comparison-note" role="status">{notice}</p>
   {ready&&(items.length?<><p id="comparison-scroll-hint" className="comparison-note">Scroll horizontally to compare columns. Focus the table region to scroll with the keyboard.</p><ComparisonTable items={items} productHref={href} onRemove={removeItem}/></>:<div className="comparison-empty"><ShopIcon name="specifications" size={40}/><h3>No products to compare</h3><p>Add products to compare their documented information.</p><Link href={origin??"/explore"}>Browse products</Link></div>)}
   {ready&&<section className="comparison-picker"><button type="button" className="comparison-picker-toggle" aria-expanded={picker&&!full} aria-controls="comparison-catalog" disabled={full} onClick={()=>setPicker(v=>!v)}>{full?"Comparison is full":picker?"Hide catalog":"Add products"}<ShopIcon name="chevron" size={16}/></button>
    {full&&<p className="comparison-note">Remove a product before adding another.</p>}
    <div id="comparison-catalog" hidden={!picker||full}>{available.length?<div className="home-grid comparison-catalog-grid">{available.map(item=><div key={item.product.id}><ProductCard product={item.product} productHref={href(item.product.id)} favorite={favorites.includes(item.product.id)} onFavorite={()=>toggle(item.product.id)} lazy/><button type="button" className="comparison-add" aria-label={"Add "+item.title+" to compare"} onClick={()=>addItem(item.product.id)}>Add to compare</button></div>)}</div>:<p>No more catalog products.</p>}</div>
   </section>}
   <p className="comparison-note">Only explicitly selected product IDs are stored in this tab. No automatic ranking or recommendation is calculated.</p>
  </main><BottomNav active=""/>
 </div>;
}
