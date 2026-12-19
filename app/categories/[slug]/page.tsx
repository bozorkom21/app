import type {Metadata,Viewport} from "next";
import {notFound} from "next/navigation";
import {Suspense} from "react";
import {categoryEntries,getCategory,getCategoryProducts} from "../data";
import {CategoryProductsFlow} from "./category-products-flow";
import {filterOptions} from "../../search/filter-data";
import "../../home/home.css";
import "../../search/search.css";
import "../../search/results/results.css";
import "../categories.css";
import "./category-products.css";
import "../../search/filter.css";
import "../../search/sort.css";

export const viewport:Viewport={themeColor:"#FFFFFF"};
export function generateStaticParams(){return categoryEntries.map(c=>({slug:c.id}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{
 const category=getCategory((await params).slug);
 return {title:category?category.label+" | DROPS":"Category | DROPS"};
}
export default async function CategoryProductsPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params,category=getCategory(slug);
 if(!category)notFound();
 const products=getCategoryProducts(category.id);
 return <Suspense fallback={<main className="shop-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading category products…</main>}><CategoryProductsFlow category={category} products={products} filterOptions={filterOptions}/></Suspense>;
}
