import type { Product } from "../data";
import { ShopImage } from "./shop-image";
import { ShopIcon } from "./shop-icons";

export function ProductCard({product,favorite,onFavorite,lazy=false,showBrand=true,imageSizes="(max-width: 430px) calc((100vw - 49px) / 2), 190px"}:{product:Product;favorite:boolean;onFavorite:()=>void;lazy?:boolean;showBrand?:boolean;imageSizes?:string}) {
  return (
    <article className="product-card min-w-0">
      <div className="product-art relative">
        <ShopImage group={product.assetGroup} name={"product-"+product.asset} width={172} height={164} variants={[172,344,516]} sizes={imageSizes} alt={product.name} className="product-image" lazy={lazy} />
        <button type="button" className={"product-favorite"+(favorite?" is-favorite":"")} aria-label={(favorite?"Remove from wishlist: ":"Add to wishlist: ")+product.name} aria-pressed={favorite} onClick={onFavorite}><span><ShopIcon name="favorite" size={16} filled={favorite}/></span></button>
      </div>
      {showBrand&&<p className="product-brand">{product.brand}</p>}
      <h3 className="product-name">{product.name}</h3>
      <p className="product-price">{product.price}</p>
    </article>
  );
}
