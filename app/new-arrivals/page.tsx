import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {arrivalProducts} from "./data";
import {filterOptions} from "../search/filter-data";
import {NewArrivalsFlow} from "./new-arrivals-flow";
import "../home/home.css";
import "../search/search.css";
import "../search/results/results.css";
import "../categories/categories.css";
import "../categories/[slug]/category-products.css";
import "../search/filter.css";
import "../search/sort.css";
import "./new-arrivals.css";

export const metadata:Metadata={title:"New arrivals | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function NewArrivalsPage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading new arrivals…</main>}><NewArrivalsFlow products={arrivalProducts} filterOptions={filterOptions}/></Suspense>;
}
