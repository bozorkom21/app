import Link from "next/link";
import { ShopIcon, type ShopIconName } from "./shop-icons";
const tabs: {label:string;icon:ShopIconName;href:string}[]=[
  {label:"Home",icon:"home",href:"/home"},
  {label:"Explore",icon:"explore",href:"/explore"},
  {label:"Wishlist",icon:"heart",href:"/wishlist"},
  {label:"Message",icon:"message",href:"/message"},
  {label:"Profile",icon:"profile",href:"/profile"},
];
export function BottomNav({active="Home",available=["Home","Explore","Wishlist","Message","Profile"]}:{active?:string;available?:readonly string[]}) {
  return <nav className="shop-bottom-nav" aria-label="Main navigation">{tabs.map(tab=>available.includes(tab.label)?
    <Link key={tab.label} href={tab.href} aria-current={active===tab.label?"page":undefined}><ShopIcon name={tab.icon}/><span>{tab.label}</span></Link>:
    <button key={tab.label} type="button" disabled aria-label={tab.label+" — not available in this prototype yet"}><ShopIcon name={tab.icon}/><span>{tab.label}</span></button>)}</nav>;
}
