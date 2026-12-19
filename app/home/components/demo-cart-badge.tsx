"use client";
import {ShopIcon} from "./shop-icons";
import {cartQuantity} from "../../shared/cart-model";
import {useDemoCart} from "../../shared/use-demo-cart";
export function DemoCartBadge(){
 const count=cartQuantity(useDemoCart());
 return <button type="button" disabled aria-label={"Demo cart: "+count+" items. Cart screen not available yet."}><ShopIcon name="bag" size={20}/>{count>0&&<span className="bag-count" aria-hidden="true">{count}</span>}</button>;
}
