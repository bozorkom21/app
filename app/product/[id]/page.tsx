import {notFound} from "next/navigation";
import type {Metadata,Viewport} from "next";
import {catalog,getProduct,productTitle,recommendedIds} from "../data";
import {ProductDetails} from "../product-details";
import {ProductViewRecorder} from "../product-view-recorder";
import "../../home/home.css";
import "../product.css";
import "../size-guide.css";
import "../specifications.css";
import "../product-reviews.css";
import "../share.css";

export const viewport:Viewport={themeColor:"#FFFFFF"};
export function generateStaticParams(){return catalog.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
 const {id}=await params;const product=getProduct(id);
 return {title:product?productTitle(product)+" | DROPS":"Product | DROPS"};
}
export default async function ProductPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const product=getProduct(id);if(!product)notFound();
 const recommendations=recommendedIds.flatMap(key=>{const p=getProduct(key);return p&&p.id!==id?[p]:[];});
 return <><ProductViewRecorder key={product.id} id={product.id}/><ProductDetails product={product} recommendations={recommendations} galleryEnabled sizeGuideEnabled specificationsEnabled reviewsEnabled shareEnabled/></>;
}
