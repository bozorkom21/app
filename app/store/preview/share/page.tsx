import type { Metadata, Viewport } from "next";
import { StoreFlow } from "../../store-flow";
import "../../../home/home.css";
import "../../../explore/explore.css";
import "../../store.css";
export const metadata:Metadata={title:"Store share preview | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function StorePage(){return <StoreFlow originalShare/>;}
