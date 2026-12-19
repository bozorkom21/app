"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {DetailIcon} from "./icons";
import {parseSearchOrigin,readSearchQuery,productSearchBack} from "../shared/search-model";
import {productCategoryBack,type CategoryId} from "../shared/category-model";
import {productBrandBack} from "../shared/brand-model";
import {withFilterToken} from "../shared/filter-model";

export function DefaultProductBack(){
 return <Link href="/explore" aria-label="Back to Explore" className="detail-header-button"><DetailIcon name="back"/></Link>;
}
export function ProductBackLink({categoryIds=[],brandId=""}:{categoryIds?:readonly CategoryId[];brandId?:string}){
 const params=useSearchParams();
 const back=productBrandBack(params.get("via"),params.get("brand"),brandId,parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")),readSearchQuery(params.get("bq")))??productCategoryBack(params.get("via"),params.get("category"),parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")),readSearchQuery(params.get("cq")),categoryIds)??productSearchBack(params.get("via"),params.get("q"),params.get("from"));
 return back?<Link href={withFilterToken(back.href,params.get("f"))} aria-label={back.label} className="detail-header-button"><DetailIcon name="back"/></Link>:<DefaultProductBack/>;
}
