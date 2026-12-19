import type {Metadata,Viewport} from "next";
import {ProfileFlow} from "./profile-flow";
import "../home/home.css";
import "./profile.css";
export const metadata:Metadata={title:"Profile | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function ProfilePage(){return <ProfileFlow/>;}
