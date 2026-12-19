import type {Metadata,Viewport} from "next";
import {catalog} from "../product/data";
import {WishlistFlow} from "./wishlist-flow";
import "../home/home.css";
import "./wishlist.css";
export const metadata:Metadata={title:"Wishlist | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function WishlistPage(){return <WishlistFlow products={catalog}/>;}
