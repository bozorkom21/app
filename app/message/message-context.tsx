"use client";
import {useState,type FormEvent} from "react";
import Link from "next/link";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import type {Product} from "../home/data";
import {MESSAGE_DRAFT_LIMIT,validateMessageDraft} from "../shared/message-model";

export function MessageContext({product,title}:{product?:Product;title:string}){
 const [draft,setDraft]=useState(""),[status,setStatus]=useState("");
 function validate(e:FormEvent<HTMLFormElement>){e.preventDefault();setStatus(validateMessageDraft(draft)??"Local draft validated. Nothing was sent or saved to a server.");}
 return <div className="shop-screen message-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="message-context-header px-4"><Link href={product?"/product/"+product.id:"/store"} aria-label="Back to source"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="m14 8-4 4 4 4"/></svg></Link><h1>Message demo</h1><span/></header>
  <main className="flex-1 px-4">
   <div className="message-context-card">
    {product?<ShopImage group={product.assetGroup} name={"product-"+product.asset} width={172} height={164} variants={[172,344,516]} sizes="64px" className="message-context-product" alt=""/>:<ShopImage name="brand-0" width={48} height={48} variants={[60,120,180]} sizes="48px" className="message-avatar"/>}
    <div><h2>{title}</h2><p>{product?"Product context only · seller not verified":"Adidas store demo · not a connected seller"}</p></div>
   </div>
   <p className="message-context-note">This is a local draft, not a conversation. The design supplies no chat detail or sending flow. No seller will receive this text.</p>
   <form className="message-draft" onSubmit={validate}><label htmlFor="message-draft">Sample draft</label><textarea id="message-draft" rows={5} maxLength={MESSAGE_DRAFT_LIMIT} value={draft} onChange={e=>{setDraft(e.target.value);setStatus("");}} placeholder="Write a sample note" autoComplete="off"/><p className="message-note">{draft.length}/{MESSAGE_DRAFT_LIMIT} · Do not enter personal information. Draft disappears when you leave.</p><button type="submit">Validate local draft</button><button type="button" className="message-clear" onClick={()=>{setDraft("");setStatus("");}}>Clear draft</button><p className="message-note" role="status">{status}</p></form>
   <Link href="/message" className="message-inbox-link"><ShopIcon name="message" size={20}/> Open sample inbox</Link>
  </main>
 </div>;
}
