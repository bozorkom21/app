import {ProductCard} from "../../home/components/product-card";
import type {Product} from "../../home/data";
import {categoryProductRoute,type CategoryId} from "../../shared/category-model";
import type {SearchOrigin} from "../../shared/search-model";
import {withFilterToken} from "../../shared/filter-model";
import {DEFAULT_SORT,withSortMode,type SortMode} from "../../shared/sort-model";

type CatalogGridProps={products:readonly Product[];favorites:readonly string[];onFavorite:(id:string)=>void;productHref:(product:Product)=>string;label:string};
export function CatalogProductGrid({products,favorites,onFavorite,productHref,label}:CatalogGridProps){
 return <div className="home-grid results-grid category-product-grid" aria-label={label}>
  {products.map((product,i)=><ProductCard key={product.id} product={product} productHref={productHref(product)} favorite={favorites.includes(product.id)} onFavorite={()=>onFavorite(product.id)} lazy={i>=2} imageSizes="(max-width:430px) calc((100vw - 44px) / 2), 193px"/>)}
 </div>;
}
export function ProductGrid({products,favorites,onFavorite,categoryId,origin,query,directoryQuery,filterToken="",sort=DEFAULT_SORT}:{products:readonly Product[];favorites:readonly string[];onFavorite:(id:string)=>void;categoryId:CategoryId;origin:SearchOrigin;query:string;directoryQuery:string;filterToken?:string;sort?:SortMode}){
 return <CatalogProductGrid products={products} favorites={favorites} onFavorite={onFavorite} label="Products in category" productHref={product=>withSortMode(withFilterToken(categoryProductRoute(product.id,categoryId,origin,query,directoryQuery),filterToken),sort)}/>;
}
