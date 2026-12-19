import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {searchCatalog,searchBrands} from "./data";
import {SearchFlow} from "./search-flow";
import "../home/home.css";
import "./search.css";
export const metadata:Metadata={title:"Search | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function SearchPage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading local search…</main>}><SearchFlow catalog={searchCatalog} brands={searchBrands}/></Suspense>;
}
