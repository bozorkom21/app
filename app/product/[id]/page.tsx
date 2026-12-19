import {Suspense} from "react";
import {notFound} from "next/navigation";
import type {Metadata,Viewport} from "next";
import {catalog,getProduct,productTitle,recommendedIds} from "../data";
import {ProductDetails} from "../product-details";
import {ProductViewRecorder} from "../product-view-recorder";
import {readAvailability} from "../../shared/availability-model";
import {productAlternatives,type AvailabilityQuery} from "../availability-data";
import type {Product} from "../../home/data";
import "../../home/home.css";
import "../product.css";
import "../size-guide.css";
import "../specifications.css";
import "../product-reviews.css";
import "../share.css";
import "../availability.css";
import "../../compare/comparison.css";

export const viewport:Viewport={themeColor:"#FFFFFF"};
export function generateStaticParams(){return catalog.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
 const {id}=await params;const product=getProduct(id);
 return {title:product?productTitle(product)+" | DROPS":"Product | DROPS"};
}
export default async function ProductPage({params,searchParams}:{params:Promise<{id:string}>;searchParams:Promise<AvailabilityQuery>}){
 const {id}=await params;const product=getProduct(id);if(!product)notFound();
 const recommendations=recommendedIds.flatMap(key=>{const p=getProduct(key);return p&&p.id!==id?[p]:[];});
 return <><ProductViewRecorder key={product.id} id={product.id}/><Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4" role="status">Loading product…</main>}><ProductAvailabilityContent product={product} recommendations={recommendations} searchParams={searchParams}/></Suspense></>;
}

async function ProductAvailabilityContent({product,recommendations,searchParams}:{product:Product;recommendations:readonly Product[];searchParams:Promise<AvailabilityQuery>}){
 const query=await searchParams,availability=readAvailability(query.state);
 const alternatives=availability==="unavailable"?productAlternatives(product,query):[];
 return <ProductDetails product={product} recommendations={recommendations} availability={availability} alternatives={alternatives} galleryEnabled sizeGuideEnabled specificationsEnabled reviewsEnabled shareEnabled comparisonEnabled/>;
}
