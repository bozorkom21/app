import Link from "next/link";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {categoryProductsRoute,type CategoryEntry} from "../shared/category-model";
import type {SearchOrigin} from "../shared/search-model";

export function CategoryCard({category,origin,directoryQuery=""}:{category:CategoryEntry;origin:SearchOrigin;directoryQuery?:string}){
 const content=<>
  <div className="category-card-art">
   <ShopImage group={category.cover.assetGroup} name={"product-"+category.cover.asset} width={172} height={164} variants={[172,344,516]} sizes="(max-width:430px) calc((100vw - 44px) / 2), 193px" className="category-card-image" lazy/>
  </div>
  <div className="category-card-copy">
   <div><h3>{category.label}</h3><p>{category.count} {category.count===1?"product":"products"}</p></div>
   <ShopIcon name="chevron" size={12}/>
  </div>
 </>;
 return <article className="category-card">
  <Link href={categoryProductsRoute(category.id,origin,"",directoryQuery)} className="category-card-link" aria-label={category.label+", "+category.count+" "+(category.count===1?"product":"products")+", browse category"}>{content}</Link>
 </article>;
}
