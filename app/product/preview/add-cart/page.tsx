import type {Metadata,Viewport} from "next";
import {ProductDetails} from "../../product-details";
import {courtId,getProduct,recommendedIds} from "../../data";
import "../../../home/home.css";
import "../../product.css";
export const metadata:Metadata={title:"Add to cart preview | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function AddCartPreview(){
 const product=getProduct(courtId);if(!product)throw Error("Missing original product");
 const recommendations=recommendedIds.flatMap(id=>{const p=getProduct(id);return p?[p]:[];});
 return <ProductDetails product={product} recommendations={recommendations} initialCartOpen/>;
}
