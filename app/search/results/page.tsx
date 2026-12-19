import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {searchCatalog,searchBrands} from "../data";
import {allBrands} from "../../brands/data";
import {filterOptions} from "../filter-data";
import {SearchResultsFlow} from "./search-results-flow";
import "../../home/home.css";
import "../search.css";
import "./results.css";
import "../filter.css";
import "../sort.css";

export const metadata:Metadata={title:"Search results | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function SearchResultsPage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading catalog results…</main>}><SearchResultsFlow catalog={searchCatalog} brands={searchBrands} allBrands={allBrands} filterOptions={filterOptions}/></Suspense>;
}
