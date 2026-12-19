"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {DetailIcon} from "./icons";
import {productSearchBack} from "../shared/search-model";

export function DefaultProductBack(){
 return <Link href="/explore" aria-label="Back to Explore" className="detail-header-button"><DetailIcon name="back"/></Link>;
}
export function ProductBackLink(){
 const params=useSearchParams();
 const back=productSearchBack(params.get("via"),params.get("q"),params.get("from"));
 return back?<Link href={back.href} aria-label={back.label} className="detail-header-button"><DetailIcon name="back"/></Link>:<DefaultProductBack/>;
}
