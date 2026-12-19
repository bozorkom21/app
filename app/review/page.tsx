import type {Metadata,Viewport} from "next";
import {courtId,getProduct,productTitle} from "../product/data";
import {ReviewFlow} from "./review-flow";
import "../home/home.css";
import "./review.css";
export const metadata:Metadata={title:"Add review | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function ReviewPage(){
 const product=getProduct(courtId);if(!product)throw Error("Missing original product");
 return <ReviewFlow product={product} title={productTitle(product)}/>;
}
