"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import type {Product} from "../home/data";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {CART_PRODUCT_ID,CART_COLORS,CART_SIZES,DEMO_QUANTITY_LIMIT,cartQuantity,remainingQuantity,formatCartTotal,type CartColor,type CartSize} from "../shared/cart-model";
import {addDemoCartLine,useDemoCart} from "../shared/use-demo-cart";
import {SizeGuideSheet,type SizeGuideHandle} from "./size-guide-sheet";
import type {SizeGuide} from "../shared/size-guide-model";
import {canDemoPurchase,type AvailabilityState} from "../shared/availability-model";
export function PurchaseActions({product,initialOpen=false,sizeGuide,title,availability="standard"}:{product:Product;initialOpen?:boolean;sizeGuide?:SizeGuide;title?:string;availability?:AvailabilityState}){
 const supported=canDemoPurchase(product.id,CART_PRODUCT_ID,availability);
 const cart=useDemoCart(),count=cartQuantity(cart),remaining=remainingQuantity(cart);
 const [color,setColor]=useState<CartColor>("Black");
 const [size,setSize]=useState<CartSize>(42);
 const [requested,setRequested]=useState(initialOpen?3:1);
 const [notice,setNotice]=useState("");
 const [error,setError]=useState("");
 const sheet=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),guideRef=useRef<SizeGuideHandle>(null);
 const quantity=Math.min(requested,remaining);
 useEffect(()=>{if(initialOpen&&supported&&sheet.current&&!sheet.current.open)sheet.current.showModal();},[initialOpen,supported]);
 function open(){if(!supported)return;setColor("Black");setSize(42);setRequested(1);setNotice("");setError("");sheet.current?.showModal();}
 function close(){sheet.current?.close();}
 function confirm(){
  if(!supported||!sheet.current?.open||quantity<=0)return;
  const result=addDemoCartLine({productId:CART_PRODUCT_ID,color,size,quantity});
  if(!result.ok){setError("Demo quantity limit reached. No item added.");return;}
  setNotice("Added "+quantity+" to demo cart. "+(result.persisted?"Saved for this tab session.":"Storage unavailable; saved in memory only."));close();
 }
 return <>
  {sizeGuide&&<SizeGuideSheet guide={sizeGuide} title={title??product.name} openRef={guideRef}/>}
  <footer className="detail-footer" data-availability={availability} aria-label="Demo purchase actions">
   <Link href={"/message/context/product/"+product.id} className="detail-chat" aria-label="Open product message demo, seller not verified"><ShopIcon name="message" size={20}/></Link>
   <button ref={trigger} type="button" className="detail-add" disabled={!supported} aria-haspopup={supported?"dialog":undefined} onClick={open}>{availability==="unavailable"?"Unavailable":"Add to cart"}</button>
   <button type="button" className="detail-checkout" disabled>Checkout</button>
   <p role="status">{notice||(availability==="unavailable"?"Demo unavailable state · purchasing disabled · existing cart unchanged.":supported?"Demo cart · "+count+" items · no real purchase.":"No variant data supplied for this product. Purchasing is disabled.")} {count>0&&<Link href="/cart" className="underline">View cart</Link>}</p>
  </footer>
  {supported&&<dialog ref={sheet} className="add-cart-sheet" aria-labelledby="add-cart-heading" aria-describedby="add-cart-note" onClose={()=>trigger.current?.focus()} onClick={e=>{if(e.target!==e.currentTarget)return;const r=e.currentTarget.getBoundingClientRect();if(e.clientY<r.top||e.clientX<r.left||e.clientX>r.right)close();}}>
   <div className="add-cart-scroll">
    <div className="add-cart-handle" aria-hidden="true"/><button type="button" className="add-cart-close" onClick={close} aria-label="Close add to cart">×</button>
    <h2 id="add-cart-heading" className="sr-only">Add to cart</h2>
    <div className="add-cart-photo"><ShopImage group="product" name="court-hero" width={308} height={132} variants={[308,616,924]} sizes="(max-width:360px) calc(100vw - 64px), 308px" alt="Original Courtblock product photograph" className="add-cart-image"/></div>
    <div className="add-cart-price-row"><strong>{product.price}</strong><span aria-label="Sample stock from design: 5">Stock: 5</span></div>
    <fieldset className="add-cart-field"><legend>Color</legend><div className="add-cart-options">{CART_COLORS.map(c=><label key={c} className="add-cart-option"><input type="radio" name="cart-color" value={c} checked={color===c} onChange={()=>setColor(c)}/><span>{c}</span></label>)}</div></fieldset>
    <fieldset className="add-cart-field"><legend>Size</legend>{sizeGuide&&<button type="button" className="add-cart-size-guide" aria-haspopup="dialog" onClick={e=>guideRef.current?.open(e.currentTarget)}>Size guide<ShopIcon name="ruler" size={16}/></button>}<div className="add-cart-options add-cart-sizes">{CART_SIZES.map(s=><label key={s} className="add-cart-option"><input type="radio" name="cart-size" value={s} disabled={s===39} checked={size===s} onChange={()=>setSize(s)}/><span>{s}</span></label>)}</div></fieldset>
    <section className="add-cart-field" aria-labelledby="quantity-label"><h3 id="quantity-label">Quantity</h3><div className="add-cart-stepper">
     <button type="button" aria-label="Decrease quantity" disabled={quantity<=1} onClick={()=>setRequested(quantity-1)}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3.75 9H14.25"/></svg></button>
     <output aria-live="polite" aria-label="Selected quantity">{quantity}</output>
     <button type="button" aria-label="Increase quantity" disabled={quantity>=remaining} onClick={()=>setRequested(quantity+1)}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M3 9H15M9 3V15"/></svg></button>
    </div></section>
    <p className="add-cart-note" id="add-cart-note">Demo only. Stock and choices are sample data. Limit {DEMO_QUANTITY_LIMIT} pairs of this product in the demo cart. Other color photos are not supplied.</p>
    {remaining===0&&<p className="add-cart-note" role="status">Demo cart limit reached.</p>}{error&&<p className="add-cart-error" role="alert">{error}</p>}
   </div>
   <footer className="add-cart-submit"><button type="button" disabled={quantity===0} onClick={confirm}>Add to cart ({formatCartTotal(quantity)})</button></footer>
  </dialog>}
 </>;
}
