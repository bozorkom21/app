import type {Metadata,Viewport} from "next";
import {ProfileFlow} from "../profile-flow";
import "../../home/home.css";
import "../profile.css";
export const metadata:Metadata={title:"Profile preview | DROPS"};
export const viewport:Viewport={themeColor:"#FFFFFF"};
export default function ProfilePage(){return <ProfileFlow preview/>;}
