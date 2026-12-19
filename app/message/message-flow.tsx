"use client";
import {useEffect,useRef,useState} from "react";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {BottomNav} from "../home/components/bottom-nav";
import {MESSAGE_FIXTURE,MESSAGE_FILTERS,filterThreads,markThreads,unreadCount,type MessageFilter,type DemoThread} from "../shared/message-model";

function Avatar({thread}:{thread:DemoThread}){
 return <ShopImage name={"brand-"+thread.asset} width={48} height={48} variants={[60,120,180]} sizes="48px" className="message-avatar"/>;
}
export function MessageFlow({preview=false}:{preview?:boolean}){
 const [threads,setThreads]=useState<readonly DemoThread[]>(MESSAGE_FIXTURE);
 const [filter,setFilter]=useState<MessageFilter>("All");
 const [query,setQuery]=useState("");
 const [editing,setEditing]=useState(false);
 const [selected,setSelected]=useState<string[]>([]);
 const [openId,setOpenId]=useState<string|null>(null);
 const [notice,setNotice]=useState("");
 const dialog=useRef<HTMLDialogElement>(null);
 const search=useRef<HTMLInputElement>(null);
 const trigger=useRef<HTMLButtonElement|null>(null);
 const visible=filterThreads(threads,filter,query);
 const unread=unreadCount(threads),active=threads.find(t=>t.id===openId);
 useEffect(()=>{const el=dialog.current;if(!el)return;if(openId&&!el.open)el.showModal();else if(!openId&&el.open)el.close();},[openId]);
 function changeFilter(next:MessageFilter){setFilter(next);setSelected([]);setNotice("");}
 function mark(value:boolean){
  setThreads(old=>markThreads(old,selected,value));
  setNotice(selected.length+" sample conversation"+(selected.length===1?"":"s")+" marked "+(value?"unread.":"read."));
  setSelected([]);
 }
 function open(thread:DemoThread,button:HTMLButtonElement){
  trigger.current=button;setOpenId(thread.id);setThreads(old=>markThreads(old,[thread.id],false));
 }
 function close(){dialog.current?.close();setOpenId(null);}
 return <div className="shop-screen message-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <main className="message-main flex-1 px-4" aria-labelledby="message-heading">
   <h1 id="message-heading" className="sr-only">Message</h1>
   <div className="home-search message-search"><ShopIcon name="search" size={20}/><label htmlFor="message-search" className="sr-only">Search store name</label><input ref={search} id="message-search" type="search" placeholder="Search store name" value={query} onChange={e=>{setQuery(e.target.value);setSelected([]);setNotice("");}} autoComplete="off"/></div>
   <nav className="message-filters" aria-label="Filter sample conversations">{MESSAGE_FILTERS.map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>changeFilter(f)}>{f}</button>)}</nav>
   <div className="message-summary"><p aria-live="polite">You have {unread} unread {unread===1?"message":"messages"}.</p><button type="button" aria-pressed={editing} onClick={()=>{setEditing(v=>!v);setSelected([]);setNotice("");}}>{editing?"Done":"Edit"}</button></div>
   {editing&&<div className="message-edit-actions"><button type="button" disabled={!visible.length} onClick={()=>setSelected(visible.map(t=>t.id))}>Select all shown</button><button type="button" disabled={!selected.length} onClick={()=>mark(false)}>Mark read</button><button type="button" disabled={!selected.length} onClick={()=>mark(true)}>Mark unread</button></div>}
   <ul className="message-list" aria-label="Sample store conversations">
    {visible.map(t=><li key={t.id} className="message-row">
     {editing?<label className="message-check"><input type="checkbox" checked={selected.includes(t.id)} onChange={e=>setSelected(old=>e.target.checked?[...old,t.id]:old.filter(id=>id!==t.id))} aria-label={"Select "+t.store}/></label>:<span className={"message-dot"+(t.unread?" unread":"")} aria-hidden="true"/>}
     {editing?<div className="message-row-content"><Avatar thread={t}/><div className="message-copy"><div className="message-title-row"><strong>{t.store}</strong><span>{t.time}</span></div><p>{t.snippet}</p><span className="sr-only">{t.unread?"Unread":"Read"}</span></div></div>:<button type="button" className="message-row-content" aria-haspopup="dialog" aria-label={t.store+", "+(t.unread?"unread":"read")+", sample conversation"} onClick={e=>open(t,e.currentTarget)}><Avatar thread={t}/><div className="message-copy"><div className="message-title-row"><strong>{t.store}</strong><span>{t.time}</span></div><p>{t.snippet}</p></div></button>}
    </li>)}
   </ul>
   {!visible.length&&<section className="message-empty"><ShopIcon name="message" size={32}/><h2>No matching messages</h2><p>Change the filter or search for another store.</p><button type="button" onClick={()=>{setQuery("");changeFilter("All");search.current?.focus();}}>Clear filters</button></section>}
   <p className="message-note" role="status">{notice}</p>
   <p className="message-note">{preview?"Original design preview · isolated sample state.":"Demo inbox · sample snippets from the supplied design. No actual orders or messages."} Read status changes are local to this page.</p>
  </main>
  <BottomNav active="Message"/>
  <dialog ref={dialog} className="message-detail" aria-labelledby="message-detail-title" onClose={()=>{setOpenId(null);const el=trigger.current;if(el?.isConnected)el.focus();else search.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}}}>
   {active&&<><div className="message-detail-header"><Avatar thread={active}/><h2 id="message-detail-title">{active.store}</h2><button type="button" onClick={close} aria-label="Close sample conversation">×</button></div><p className="message-note">Original sample snippet · {active.time}</p><p className="message-bubble">{active.snippet}</p><p className="message-note">The supplied design contains only this truncated preview. No conversation history or seller response is available.</p><button type="button" className="message-detail-done" onClick={close}>Close</button></>}
  </dialog>
 </div>;
}
