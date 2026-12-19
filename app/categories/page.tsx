import type {Metadata,Viewport} from "next";
import {Suspense} from "react";
import {searchCatalog} from "../search/data";
import {categoryEntries} from "./data";
import {CategoriesFlow} from "./categories-flow";
import "../home/home.css";
import "../search/search.css";
import "./categories.css";

export const metadata:Metadata={title:"Categories | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function CategoriesPage(){
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading categories…</main>}><CategoriesFlow categories={categoryEntries} catalogSize={searchCatalog.length}/></Suspense>;
}
