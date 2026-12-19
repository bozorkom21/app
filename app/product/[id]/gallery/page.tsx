import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {notFound} from "next/navigation";
import {catalog,courtId,getProduct,productTitle} from "../../data";
import {ProductGallery} from "../../product-gallery";
import {galleryImages} from "../../../shared/product-gallery-model";
import "../../../home/home.css";
import "../../gallery.css";

export const viewport:Viewport={themeColor:"#FFFFFF"};
export function generateStaticParams(){return catalog.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
 const p=getProduct((await params).id);return {title:p?productTitle(p)+" Gallery | DROPS":"Product Gallery | DROPS"};
}
export default async function GalleryPage({params}:{params:Promise<{id:string}>}){
 const product=getProduct((await params).id);if(!product)notFound();
 const title=productTitle(product);
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4" role="status">Loading gallery…</main>}><ProductGallery key={product.id} id={product.id} title={title} images={galleryImages(product,courtId,title)}/></Suspense>;
}
