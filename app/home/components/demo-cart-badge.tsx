"use client";
import Link from "next/link";
import {ShopIcon} from "./shop-icons";
import {cartQuantity} from "../../shared/cart-model";
import {useDemoCart} from "../../shared/use-demo-cart";
export function DemoCartBadge(){
 const count=cartQuantity(useDemoCart());
 return <Link className="demo-cart-link" href="/cart" aria-label={"Open demo cart: "+count+" items"}><ShopIcon name="bag" size={20}/>{count>0&&<span className="bag-count" aria-hidden="true">{count}</span>}</Link>;
}
