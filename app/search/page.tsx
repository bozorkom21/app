import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {catalog,productTitle} from "../product/data";
import {brands} from "../home/data";
import {SearchFlow} from "./search-flow";
import "../home/home.css";
import "./search.css";
export const metadata:Metadata={title:"Search | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
const searchCatalog=catalog.map(product=>({...product,name:productTitle(product)}));
const searchBrands=brands.filter(brand=>searchCatalog.some(p=>p.brandId===brand.id));
export default function SearchPage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading local search…</main>}><SearchFlow catalog={searchCatalog} brands={searchBrands}/></Suspense>;
}
