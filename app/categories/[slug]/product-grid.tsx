import {ProductCard} from "../../home/components/product-card";
import type {Product} from "../../home/data";
import {categoryProductRoute,type CategoryId} from "../../shared/category-model";
import type {SearchOrigin} from "../../shared/search-model";
import {withFilterToken} from "../../shared/filter-model";
import {DEFAULT_SORT,withSortMode,type SortMode} from "../../shared/sort-model";

type CatalogGridProps={products:readonly Product[];favorites:readonly string[];onFavorite:(id:string)=>void;productHref:(product:Product)=>string;label:string;onRemove?:(id:string)=>void};
export function CatalogProductGrid({products,favorites,onFavorite,productHref,label,onRemove}:CatalogGridProps){
 return <div className="home-grid results-grid category-product-grid" aria-label={label}>
  {products.map((product,i)=>{
   const card=<ProductCard key={product.id} product={product} productHref={productHref(product)} favorite={favorites.includes(product.id)} onFavorite={()=>onFavorite(product.id)} lazy={i>=2} imageSizes="(max-width:430px) calc((100vw - 44px) / 2), 193px"/>;
   return onRemove?<div key={product.id} className="viewed-grid-item">{card}<button type="button" className="viewed-remove" aria-label={"Remove "+product.name+" from recently viewed"} onClick={()=>onRemove(product.id)}>Remove</button></div>:card;
  })}
 </div>;
}
export function ProductGrid({products,favorites,onFavorite,categoryId,origin,query,directoryQuery,filterToken="",sort=DEFAULT_SORT}:{products:readonly Product[];favorites:readonly string[];onFavorite:(id:string)=>void;categoryId:CategoryId;origin:SearchOrigin;query:string;directoryQuery:string;filterToken?:string;sort?:SortMode}){
 return <CatalogProductGrid products={products} favorites={favorites} onFavorite={onFavorite} label="Products in category" productHref={product=>withSortMode(withFilterToken(categoryProductRoute(product.id,categoryId,origin,query,directoryQuery),filterToken),sort)}/>;
}
