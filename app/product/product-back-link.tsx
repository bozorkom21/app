"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {DetailIcon} from "./icons";
import {parseSearchOrigin,readSearchQuery,productSearchBack} from "../shared/search-model";
import {productCategoryBack,type CategoryId} from "../shared/category-model";

export function DefaultProductBack(){
 return <Link href="/explore" aria-label="Back to Explore" className="detail-header-button"><DetailIcon name="back"/></Link>;
}
export function ProductBackLink({categoryIds=[]}:{categoryIds?:readonly CategoryId[]}){
 const params=useSearchParams();
 const back=productCategoryBack(params.get("via"),params.get("category"),parseSearchOrigin(params.get("from")),readSearchQuery(params.get("q")),readSearchQuery(params.get("cq")),categoryIds)??productSearchBack(params.get("via"),params.get("q"),params.get("from"));
 return back?<Link href={back.href} aria-label={back.label} className="detail-header-button"><DetailIcon name="back"/></Link>:<DefaultProductBack/>;
}
