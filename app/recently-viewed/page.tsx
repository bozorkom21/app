import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {searchCatalog} from "../search/data";
import {filterOptions} from "../search/filter-data";
import {RecentlyViewedFlow} from "./recently-viewed-flow";
import "../home/home.css";
import "../search/search.css";
import "../search/results/results.css";
import "../categories/categories.css";
import "../categories/[slug]/category-products.css";
import "../search/filter.css";
import "../search/sort.css";
import "./recently-viewed.css";

export const metadata:Metadata={title:"Recently viewed | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function RecentlyViewedPage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading viewing history…</main>}><RecentlyViewedFlow catalog={searchCatalog} filterOptions={filterOptions}/></Suspense>;
}
