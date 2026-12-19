import {ProductCard} from "../../home/components/product-card";
import type {Product} from "../../home/data";
import {categoryProductRoute,type CategoryId} from "../../shared/category-model";
import type {SearchOrigin} from "../../shared/search-model";
import {withFilterToken} from "../../shared/filter-model";

export function ProductGrid({products,favorites,onFavorite,categoryId,origin,query,directoryQuery,filterToken=""}:{products:readonly Product[];favorites:readonly string[];onFavorite:(id:string)=>void;categoryId:CategoryId;origin:SearchOrigin;query:string;directoryQuery:string;filterToken?:string}){
 return <div className="home-grid results-grid category-product-grid" aria-label="Products in category">
  {products.map((product,i)=><ProductCard key={product.id} product={product} productHref={withFilterToken(categoryProductRoute(product.id,categoryId,origin,query,directoryQuery),filterToken)} favorite={favorites.includes(product.id)} onFavorite={()=>onFavorite(product.id)} lazy={i>=2} imageSizes="(max-width:430px) calc((100vw - 44px) / 2), 193px"/>)}
 </div>;
}
