import type { Metadata, Viewport } from "next";
import { HomeCatalog } from "./components/home-catalog";
import { BottomNav } from "./components/bottom-nav";
import { ShopIcon } from "./components/shop-icons";
import "./home.css";

export const metadata: Metadata={title:"Home | DROPS"};
export const viewport: Viewport={themeColor:"#FFFFFF"};

export default function HomePage(){
  return <div className="shop-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
    <header className="shop-header px-4">
      <div className="shop-location min-w-0">
        <div className="location-label">Your location <span className="demo-label">Demo</span></div>
        <div className="location-address"><ShopIcon name="pin" size={14}/><span>Jl. Malioboro, Blok Z, no. 18</span><svg aria-hidden="true" width="8" height="8" viewBox="0 0 8 8"><path d="m1 2 3 3 3-3" fill="none" stroke="currentColor"/></svg></div>
      </div>
      <div className="shop-header-actions">
        <button type="button" disabled aria-label="Notifications — not available yet"><ShopIcon name="bell" size={20}/></button>
        <button type="button" disabled aria-label="Cart — 9 sample items, not available yet"><ShopIcon name="bag" size={20}/><span className="bag-count" aria-hidden="true">9</span></button>
      </div>
    </header>
    <main className="shop-main flex-1"><HomeCatalog/></main>
    <BottomNav/>
  </div>;
}
