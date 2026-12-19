import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {allBrands} from "./data";
import {BrandsFlow} from "./brands-flow";
import "../home/home.css";
import "../search/search.css";
import "./brands.css";

export const metadata:Metadata={title:"All brands | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function BrandsPage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading brands…</main>}><BrandsFlow brands={allBrands}/></Suspense>;
}
