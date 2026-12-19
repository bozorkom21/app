import type {Metadata,Viewport} from "next";
import {catalog} from "../../product/data";
import {CheckoutFlow} from "../checkout-flow";
import "../../home/home.css";
import "../checkout.css";
export const metadata:Metadata={title:"Checkout preview | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function CheckoutPage(){return <CheckoutFlow products={catalog} preview/>;}
