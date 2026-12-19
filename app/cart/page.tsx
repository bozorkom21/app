import type {Metadata,Viewport} from "next";
import {catalog} from "../product/data";
import {CartFlow} from "./cart-flow";
import "../home/home.css";
import "./cart.css";
export const metadata:Metadata={title:"Cart | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function CartPage(){return <CartFlow products={catalog}/>;}
