import type { Metadata, Viewport } from "next";
import { BottomNav } from "../home/components/bottom-nav";
import { ExploreCatalog } from "./explore-catalog";
import "../home/home.css";
import "./explore.css";

export const metadata:Metadata={title:"Explore | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function ExplorePage(){
  return <div className="shop-screen explore-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
    <main className="shop-main flex-1" aria-label="Explore demo catalog"><h1 className="sr-only">Explore</h1><ExploreCatalog/></main>
    <BottomNav active="Explore"/>
  </div>;
}
