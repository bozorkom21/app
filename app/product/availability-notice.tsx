"use client";
import Link from "next/link";
import {useId} from "react";
import {useSearchParams} from "next/navigation";
import {ShopIcon} from "../home/components/shop-icons";
import {DetailIcon} from "./icons";
import {useDemoFavorites} from "../home/components/use-demo-favorites";
import {CatalogProductGrid} from "../categories/[slug]/product-grid";
import type {Product} from "../home/data";
import {productGalleryPath} from "./gallery-context";
import {parseSearchOrigin,searchBackRoute} from "../shared/search-model";

export function AvailabilityNotice({alternatives}:{alternatives:readonly Product[]}){
 const params=useSearchParams(),{favorites,toggle}=useDemoFavorites(),heading=useId(),relatedHeading=useId();
 // A different product never inherits this product's unavailable fixture.
 const context=new URLSearchParams(params.toString());context.delete("state");
 return <section className="availability-section px-4" aria-labelledby={heading}>
  <div className="availability-notice"><ShopIcon name="bag" size={28}/><div><p className="availability-kicker">Demo scenario</p><h2 id={heading}>Product unavailable</h2><p>Purchasing is disabled in this demonstration. Actual stock and the reason for unavailability are not known.</p></div></div>
  <div className="availability-related"><h2 id={relatedHeading}>Related catalog products</h2><p className="availability-caption">Related by documented brand or catalog category. Stock and purchase availability are not confirmed.</p>
   <p className="availability-count" role="status">{alternatives.length} {alternatives.length===1?"product":"products"}</p>
   {alternatives.length>0?<CatalogProductGrid products={alternatives} favorites={favorites} onFavorite={toggle} label="Related catalog products" productHref={p=>productGalleryPath(p.id,"details",context)}/>:<div className="availability-empty"><ShopIcon name="search" size={36}/><h3>No related products in this catalog view</h3><p>No confirmed related catalog entries were found.</p></div>}
   <Link className="availability-browse" href={searchBackRoute(parseSearchOrigin(params.get("from")))}><DetailIcon name="back" size={20}/>Browse catalog</Link>
  </div>
 </section>;
}
