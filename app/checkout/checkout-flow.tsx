"use client";
import {useState,useRef,type FormEvent} from "react";
import Link from "next/link";
import type {Product} from "../home/data";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {CartPhoto} from "../cart/cart-photo";
import {useDemoCart} from "../shared/use-demo-cart";
import {CHECKOUT_PREVIEW,CHECKOUT_PAYMENT_METHODS,CHECKOUT_FEES,checkoutLines,checkoutTotals,validateCheckout,cartPrices,lineKey,formatMoney,type CheckoutPayment} from "../shared/cart-model";
import {ShippingIcon} from "./icons";

export function CheckoutFlow({products,preview=false}:{products:readonly Product[];preview?:boolean}){
 const saved=useDemoCart();
 const cart=preview?CHECKOUT_PREVIEW:saved;
 const lines=checkoutLines(cart);
 const [protection,setProtection]=useState(preview);
 const [voucher,setVoucher]=useState(preview);
 const [payment,setPayment]=useState<CheckoutPayment|null>(null);
 const [ack,setAck]=useState(false);
 const [panel,setPanel]=useState<"voucher"|"message"|"shipping"|"payment"|null>(null);
 const [message,setMessage]=useState("");
 const [status,setStatus]=useState("");
 const statusRef=useRef<HTMLParagraphElement>(null);
 const total=checkoutTotals(cart,{protection,voucher});
 function changePanel(next:typeof panel){setPanel(old=>old===next?null:next);}
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const error=validateCheckout(cart,payment,ack);
  setStatus(error??"Demo validation complete. No order was created, no message was sent, and no payment was made.");
  statusRef.current?.focus();
 }
 const summary=[["Subtotal order",total.subtotal],["Shipping",total.shipping],["Tax",total.tax],["Protection product",total.protection],["Service fee",total.service],["Voucher discount",-total.discount]] as const;
 return <div className="shop-screen checkout-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="checkout-header px-4"><Link href={preview?"/cart/preview/initial":"/cart"} className="checkout-back" aria-label="Back to cart"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="m14 8-4 4 4 4"/></svg></Link><h1>Checkout</h1><span className="checkout-header-spacer"/></header>
  {lines.length===0?<main className="checkout-empty flex-1 px-4"><ShopIcon name="bag" size={48}/><h2>No selected products</h2><p>Choose at least one item in your demo cart to continue.</p><Link href="/cart">Back to cart</Link></main>:
   <form className="flex flex-1 flex-col" onSubmit={submit}>
    <main className="flex-1">
     <div className="checkout-address"><ShopIcon name="pin" size={16}/><div><strong>{preview?"Jl. Soekarno Hatta":"Delivery address"}</strong><p>{preview?"Jl. Borobudur III, Griya Shanta Inside HH, No. 938109, S...":"Not collected in this demo."}</p></div><ShopIcon name="chevron" size={10}/></div>
     <p className="checkout-note px-4">{preview?"Original preview · sample address and reconciled fees. Changes do not affect your cart.":"Demo only · no delivery address or payment details are collected."}</p>
     <section className="checkout-products px-4" aria-label="Selected cart items">
      {lines.map(line=>{const product=products.find(p=>p.id===line.productId);if(!product)return null;return <article className="checkout-item" key={lineKey(line)}><CartPhoto line={line} product={product}/><div className="checkout-item-copy"><p className="checkout-muted">{product.brand}</p><h2>{product.name}</h2><p className="checkout-muted">{preview&&line.color==="Greys"?"GREY":line.color}, {line.size}</p><div className="checkout-item-price"><strong>{formatMoney(cartPrices[line.productId])}</strong><span>x{line.quantity}</span></div></div></article>;})}
     </section>
     <section className="checkout-options px-4" aria-label="Delivery and protection">
      <label className="checkout-protection"><input type="checkbox" checked={protection} onChange={e=>setProtection(e.target.checked)}/><span><strong>Damage protection</strong><span>Protect your purchase from accidental scuffs or defects.</span><span className="checkout-protection-price">{formatMoney(CHECKOUT_FEES.protectionPerUnit)} <b>x{total.quantity}</b></span></span></label>
      <div className="checkout-delivery"><ShippingIcon/><div><strong>{preview?"Arrives no later than Nov 1–3.":"Sample delivery window: Nov 1–3."}</strong><p>Claim a voucher of up to $3 if your order hasn’t arrived by Nov 3.</p><p className="checkout-note">Illustrative design copy only; no delivery guarantee or voucher entitlement.</p></div></div>
     </section>
     <section className="checkout-extras px-4" aria-label="Order options">
      <button type="button" className="checkout-option-row" aria-expanded={panel==="voucher"} onClick={()=>changePanel("voucher")}><strong>Voucher</strong><span>{voucher?"−$15,00":"Not yet"}<ShopIcon name="chevron" size={10}/></span></button>
      {panel==="voucher"&&<label className="checkout-panel"><input type="checkbox" checked={voucher} onChange={e=>setVoucher(e.target.checked)}/> Apply sample $15 discount (no real coupon).</label>}
      <button type="button" className="checkout-option-row" aria-expanded={panel==="message"} onClick={()=>changePanel("message")}><strong>Message for seller</strong><span>{message?"Edit message":"Leave a message"}<ShopIcon name="chevron" size={10}/></span></button>
      {panel==="message"&&<div className="checkout-panel checkout-note-panel"><label htmlFor="seller-note">Local demo note (optional)</label><textarea id="seller-note" rows={3} maxLength={200} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Sample note only" autoComplete="off"/><p>Do not enter personal information. This note stays in page memory and is never sent or stored.</p></div>}
      <button type="button" className="checkout-option-row" aria-expanded={panel==="shipping"} onClick={()=>changePanel("shipping")}><strong>Shipping method</strong><span>See all<ShopIcon name="chevron" size={10}/></span></button>
      {panel==="shipping"&&<p className="checkout-panel">Sample shipping fee: $10,00. The source does not specify carriers, service tiers or alternative fees.</p>}
     </section>
     <fieldset className="checkout-payments px-4">
      <legend>Payment method</legend>
      {CHECKOUT_PAYMENT_METHODS.map(method=><label key={method} className="checkout-payment-row">{method==="QRIS"&&<span className="checkout-payment-logo"><ShopImage group="checkout" name="qris" width={16} height={6} variants={[16,32,48]} sizes="16px"/></span>}<span className="checkout-payment-label">{method}</span><input type="radio" name="payment" value={method} checked={payment===method} onChange={()=>{setPayment(method);setStatus("");}}/></label>)}
      <button type="button" className="checkout-option-row checkout-more-payments" aria-expanded={panel==="payment"} onClick={()=>changePanel("payment")}><span className="checkout-extra-symbols" aria-hidden="true"><i>◯</i><i>••</i><i>ü</i></span><span>See all option<ShopIcon name="chevron" size={10}/></span></button>
      {panel==="payment"&&<p className="checkout-panel">Only QRIS, Gopay and Dana are named in the design. No other payment methods or provider connections are implemented.</p>}
     </fieldset>
     <section className="checkout-details px-4" aria-labelledby="payment-details-title"><h2 id="payment-details-title">Payment details</h2><dl className="checkout-summary">{summary.map(([label,value])=><div key={label}><dt>{label}</dt><dd className={label==="Voucher discount"&&value<0?"checkout-discount":""}>{value<0?"-"+formatMoney(-value):formatMoney(value)}</dd></div>)}<div className="checkout-subtotal"><dt>Payment subtotal</dt><dd aria-live="polite">{formatMoney(total.total)}</dd></div></dl>
     <p className="checkout-note">All fees are fixed sample values from the design; protection is per unit and discount is optional. No tax, shipping or insurance quote is provided.</p>
     </section>
    </main>
    <footer className="checkout-footer"><label className="checkout-ack"><input type="checkbox" checked={ack} onChange={e=>{setAck(e.target.checked);setStatus("");}}/><span>I understand this is a demo. No real order or payment will be made.</span></label><button type="submit" aria-describedby="checkout-submit-note">Place an order</button><p id="checkout-submit-note">Validates this demo only; no order submission.</p><p ref={statusRef} tabIndex={-1} role="status" className="checkout-result">{status}</p></footer>
   </form>}
 </div>;
}
