"use client";
import type {Product} from "../home/data";
import {useDemoFavorites} from "../home/components/use-demo-favorites";
import {ProductCard} from "../home/components/product-card";
import {DetailIcon} from "./icons";

export function DetailFavorite({product}:{product:Product}){
 const {favorites,toggle}=useDemoFavorites();
 const selected=favorites.includes(product.id);
 return <button type="button" className={"detail-favorite"+(selected?" selected":"")} aria-pressed={selected} aria-label={(selected?"Remove from wishlist: ":"Add to wishlist: ")+product.name} onClick={()=>toggle(product.id)}><DetailIcon name="heart" size={20} filled={selected}/></button>;
}
export function DetailRecommendations({products}:{products:readonly Product[]}){
 const {favorites,toggle}=useDemoFavorites();
 return <div className="home-grid">{products.map(p=><ProductCard key={p.id} product={p} favorite={favorites.includes(p.id)} onFavorite={()=>toggle(p.id)} lazy/>)}</div>;
}
