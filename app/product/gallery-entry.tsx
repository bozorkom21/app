"use client";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {ShopIcon} from "../home/components/shop-icons";
import {productGalleryPath} from "./gallery-context";

export function GalleryEntry({id}:{id:string}){
 const params=useSearchParams();
 return <Link className="detail-gallery-entry" href={productGalleryPath(id,"gallery",params)}><ShopIcon name="search" size={18}/>View photo gallery<ShopIcon name="chevron" size={10}/></Link>;
}
