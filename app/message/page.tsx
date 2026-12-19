import type {Metadata,Viewport} from "next";
import {MessageFlow} from "./message-flow";
import "../home/home.css";
import "./message.css";
export const metadata:Metadata={title:"Message | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function MessagePage(){return <MessageFlow/>;}
