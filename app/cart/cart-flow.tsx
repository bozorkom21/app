"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import type {Product} from "../home/data";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {lineKey,isSelected,remainingQuantity,cartQuantity,lineTotalCents,selectedTotalCents,formatMoney,setCartQuantity,setCartSelected,selectAllCart,removeCartLine,type CartState,type CartLine} from "../shared/cart-model";
import {useDemoCart,changeDemoQuantity,changeDemoSelection,changeDemoSelectAll,deleteDemoCartLine} from "../shared/use-demo-cart";

export type CartPreview="initial"|"remove";
const fixture:CartState=[
 {productId:"piero-sneakers",color:"Greys",size:42,quantity:1,selected:true},
 {productId:"spencer",color:"Brown",size:42,quantity:3,selected:true},
 {productId:"nb-237",color:"Brown",size:42,quantity:1,selected:false},
 {productId:"vans-knu",color:"Army",size:42,quantity:1,selected:false},
];
const thumb:Partial<Record<CartLine["productId"],number>>={"piero-sneakers":0,spencer:1,"nb-237":2,"vans-knu":3};
function CartPhoto({line,product,large=false}:{line:CartLine;product:Product;large?:boolean}){
 const index=thumb[line.productId];
 if(large&&line.productId==="nb-237")return <ShopImage group="cart" name="delete-nb" width={270} height={140} variants={[270,540,810]} sizes="270px" alt={product.name} className="cart-delete-photo"/>;
 if(index!==undefined)return <ShopImage group="cart" name={"thumb-"+index} width={100} height={100} variants={[100,200,300]} sizes={large?"100px":"100px"} alt={product.name} className={large?"cart-delete-photo":"cart-thumb"}/>;
 return <ShopImage group={product.assetGroup} name={"product-"+product.asset} width={172} height={164} variants={[172,344,516]} sizes={large?"172px":"100px"} alt={product.name} className={large?"cart-delete-photo":"cart-thumb"}/>;
}
function TrashIcon(){return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 10v6M14 10v6"/></svg>;}
export function CartFlow({products,preview}:{products:readonly Product[];preview?:CartPreview}){
 const saved=useDemoCart();
 const [local,setLocal]=useState<CartState>(fixture);
 const cart=preview?local:saved;
 const [editing,setEditing]=useState(false);
 const [revealed,setRevealed]=useState<string|null>(preview==="remove"?lineKey(fixture[2]):null);
 const [pending,setPending]=useState<string|null>(preview==="remove"?lineKey(fixture[2]):null);
 const [notice,setNotice]=useState("");
 const dialog=useRef<HTMLDialogElement>(null),returnFocus=useRef<HTMLElement|null>(null),header=useRef<HTMLHeadingElement>(null);
 const touch=useRef<{x:number;y:number}|null>(null);
 const pendingLine=cart.find(l=>lineKey(l)===pending);
 const pendingProduct=products.find(p=>p.id===pendingLine?.productId);
 const allSelected=cart.length>0&&cart.every(isSelected);
 const someSelected=cart.some(isSelected);
 const selectAllRef=useRef<HTMLInputElement>(null);
 useEffect(()=>{if(selectAllRef.current)selectAllRef.current.indeterminate=someSelected&&!allSelected;},[someSelected,allSelected]);
 useEffect(()=>{const el=dialog.current;if(!el)return;if(pendingLine&&!el.open)el.showModal();else if(!pendingLine&&el.open)el.close();},[pendingLine]);
 function result(r:{ok:boolean;persisted:boolean},message:string){setNotice(r.ok?message+(r.persisted?"":" Saved in memory only."):"Change not applied. Check the demo quantity limit.");}
 function quantity(key:string,n:number){if(preview){setLocal(old=>setCartQuantity(old,key,n)??old);setNotice("Quantity updated.");}else result(changeDemoQuantity(key,n),"Quantity updated.");}
 function select(key:string,checked:boolean){if(preview)setLocal(old=>setCartSelected(old,key,checked));else result(changeDemoSelection(key,checked),"Selection updated.");}
 function selectAll(checked:boolean){if(preview)setLocal(old=>selectAllCart(old,checked));else result(changeDemoSelectAll(checked),"Selection updated.");}
 function askRemove(key:string,trigger:HTMLElement){returnFocus.current=trigger;setPending(key);}
 function dismiss(){dialog.current?.close();setPending(null);}
 function confirm(){if(!pendingLine)return;const key=lineKey(pendingLine);if(preview){setLocal(old=>removeCartLine(old,key));setNotice("Product removed.");}else result(deleteDemoCartLine(key),"Product removed.");setRevealed(null);dismiss();}
 return <div className="shop-screen cart-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="cart-header px-4">
   <Link href="/home" className="cart-back" aria-label="Back to Home"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="m14 8-4 4 4 4"/></svg></Link>
   <h1 ref={header} tabIndex={-1}>Cart</h1><button type="button" className="cart-edit" disabled={!cart.length} aria-pressed={editing} onClick={()=>{setEditing(v=>!v);setRevealed(null);}}>{editing?"Done":"Edit"}</button>
  </header>
  <main className="cart-main flex-1 px-4">
   {preview?<div className="cart-address"><ShopIcon name="pin" size={24}/><div><strong>Jl. Soekarno Hatta</strong><p>Jl. Borobudur III, Griya Shanta Inside HH, No. 9381...</p></div><ShopIcon name="chevron" size={10}/></div>:<div className="cart-address"><ShopIcon name="pin" size={24}/><div><strong>Delivery address</strong><p>Not collected in this demo.</p></div></div>}
   <p className="cart-note">{preview?"Original design preview · sample address · isolated from your cart.":"Demo cart · no stock verification or real purchase."}</p>
   {cart.length>0?<><div className="cart-select-all"><label><input ref={selectAllRef} type="checkbox" checked={allSelected} onChange={e=>selectAll(e.target.checked)}/>Select all</label><span>{cartQuantity(cart)} items</span></div>
    <div className="cart-list">{cart.map(line=>{
     const key=lineKey(line),p=products.find(p=>p.id===line.productId);if(!p)return null;
     const swipe=revealed===key;
     return <article key={key} className="cart-item-shell" onTouchStart={e=>{const t=e.changedTouches[0];touch.current={x:t.clientX,y:t.clientY};}} onTouchEnd={e=>{const t=e.changedTouches[0],s=touch.current;touch.current=null;if(s&&Math.abs(t.clientY-s.y)<35){if(t.clientX-s.x< -55)setRevealed(key);else if(t.clientX-s.x>55)setRevealed(null);}}}>
      <div className={"cart-item"+(swipe?" cart-swiped":"")}>
       <label className="cart-check"><input type="checkbox" checked={isSelected(line)} onChange={e=>select(key,e.target.checked)} aria-label={"Select "+p.name+" "+line.color+" "+line.size}/></label>
       <Link href={"/product/"+p.id} className="cart-image-link" aria-label={"View "+p.name}><CartPhoto line={line} product={p}/></Link>
       <div className="cart-item-info"><p className="cart-brand">{p.brand}</p><h2><Link href={"/product/"+p.id}>{p.name}</Link></h2><span className="cart-variant">{line.color}, {line.size}</span>
        <div className="cart-item-bottom"><strong>{formatMoney(lineTotalCents(line))}</strong><div className="cart-stepper"><button type="button" aria-label={"Decrease "+p.name} disabled={line.quantity<=1} onClick={()=>quantity(key,line.quantity-1)}>−</button><output aria-label={"Quantity of "+p.name}>{line.quantity}</output><button type="button" aria-label={"Increase "+p.name} disabled={remainingQuantity(cart,line.productId)===0} onClick={()=>quantity(key,line.quantity+1)}>+</button></div></div>
       </div>
      </div>
      {(editing||swipe)&&<button type="button" className={"cart-delete-action"+(swipe?" swipe-delete":"")} aria-label={"Remove "+p.name} onClick={e=>askRemove(key,e.currentTarget)}><TrashIcon/><span>Delete</span></button>}
     </article>;
    })}</div></>:<section className="cart-empty"><ShopIcon name="bag" size={48}/><h2>Your cart is empty</h2><p>Add a product from the demo catalog.</p><Link href="/explore">Explore shoes</Link></section>}
   <p className="cart-note" role="status">{notice}</p>
  </main>
  <footer className="cart-footer"><div className="cart-total"><span>Total price</span><strong aria-live="polite">{formatMoney(selectedTotalCents(cart))}</strong></div><button type="button" disabled>Checkout</button><p>Demo only · checkout not connected.</p></footer>
  <dialog ref={dialog} className="cart-remove-sheet" aria-labelledby="remove-heading" aria-describedby="remove-description" onClose={()=>{setPending(null);const el=returnFocus.current;if(el?.isConnected)el.focus();else header.current?.focus();}}>
   {pendingLine&&pendingProduct&&<><div className="cart-handle" aria-hidden="true"/><div className="cart-remove-art"><CartPhoto line={pendingLine} product={pendingProduct} large/></div><h2 id="remove-heading">Want to remove this product from your cart?</h2><p id="remove-description">Confirm before removing this item from your cart permanently.</p><div className="cart-remove-actions"><button type="button" onClick={dismiss}>No</button><button type="button" onClick={confirm}>Delete</button></div></>}
  </dialog>
 </div>;
}
