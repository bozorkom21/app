import Link from "next/link";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {brandResultsRoute,type BrandEntry} from "../shared/brand-model";
import type {SearchOrigin} from "../shared/search-model";

export function BrandCard({brand,origin,directoryQuery}:{brand:BrandEntry;origin:SearchOrigin;directoryQuery:string}){
 const content=<>
  <ShopImage group={brand.assetGroup} name={"brand-"+brand.asset} width={60} height={60} variants={[60,120,180]} sizes="60px" className="brand-card-logo" lazy/>
  <div className="brand-card-copy"><h3>{brand.label}</h3><p>{brand.count?brand.count+" "+(brand.count===1?"product":"products"):"0 catalog products"}</p>{!brand.count&&<span>Logo only</span>}</div>
  {brand.count>0&&<ShopIcon name="chevron" size={12}/>}
 </>;
 return <article className="brand-card">{brand.count>0?<Link className="brand-card-inner" href={brandResultsRoute(brand.id,origin,"",directoryQuery)} aria-label={brand.label+", "+brand.count+" "+(brand.count===1?"product":"products")+", browse products"}>{content}</Link>:<div className="brand-card-inner">{content}</div>}</article>;
}
