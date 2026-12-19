import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {ComparisonFlow} from "./comparison-flow";
import {comparisonCatalog} from "./data";
import "../home/home.css";
import "../product/product.css";
import "./comparison.css";
export const metadata:Metadata={title:"Compare products | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function ComparePage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4" role="status">Loading comparison…</main>}><ComparisonFlow catalog={comparisonCatalog}/></Suspense>;
}
