"use client";
import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {BottomNav} from "../home/components/bottom-nav";
import {useDemoFavorites} from "../home/components/use-demo-favorites";
import {useDemoCart} from "../shared/use-demo-cart";
import {cartQuantity} from "../shared/cart-model";
import {PROFILE_ACTIONS,PROFILE_SETTINGS,PROFILE_ALIASES,initialProfile,setProfileAlias,setProfileTheme,toggleProfileSetting,resetProfile,profileSummary,type ProfileAction,type ProfileSetting} from "../shared/profile-model";
import {ProfileIcon,type ProfileIconName} from "./icons";

type Panel=ProfileAction|ProfileSetting|"Edit profile";
const actionIcons:Record<ProfileAction,ProfileIconName>={Order:"order",History:"history",Voucher:"voucher",Address:"address",Rating:"rating",Payment:"payment",Rewards:"rewards",Help:"help"};
const settingIcons:Record<ProfileSetting,ProfileIconName>={Password:"password","Push notifications":"push",Languages:"languages",Theme:"theme","Face ID":"face",FAQ:"faq","Terms & Privacy Policy":"terms","My account":"account",Logout:"logout"};
const information:Partial<Record<Panel,string>>={
 Order:"No orders exist in this prototype. You can inspect your demo cart without placing an order.",
 History:"No verified purchase history is available. Checkout does not create orders.",
 Voucher:"The checkout design contains a sample discount. No real coupon has been issued.",
 Address:"No delivery address is collected or stored.",
 Rating:"The review form is a local demo. It does not publish or verify reviews.",
 Payment:"No payment methods or financial details are stored. Checkout has only sample options.",
 Rewards:"No rewards balance or loyalty program is connected.",
 Help:"This is a local UI prototype. There is no connected support agent.",
 Password:"Authentication is not connected. No password is collected or changed.",
 Languages:"English is the only supplied language in the original profile design.",
 FAQ:"The demo supports browsing, favorites, a local cart, checkout validation and local review drafts. No order or message is sent.",
 "Terms & Privacy Policy":"No official terms or privacy policy were supplied in the design. This panel is not a legal policy.",
 "My account":"There is no authenticated account. Only the local demo cart and favorites are shown.",
 Logout:"Reset the profile demo preferences? This does not sign out of a real account or delete your cart or favorites."
};
export function ProfileFlow({preview=false}:{preview?:boolean}){
 const [state,setState]=useState(()=>initialProfile(preview));
 const [edited,setEdited]=useState(false);
 const [panel,setPanel]=useState<Panel|null>(null);
 const [notice,setNotice]=useState("");
 const dialog=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement|null>(null);
 const cart=useDemoCart(),{favorites}=useDemoFavorites();
 const summary=profileSummary(cartQuantity(cart),favorites.length,preview);
 useEffect(()=>{const el=dialog.current;if(!el)return;if(panel&&!el.open)el.showModal();else if(!panel&&el.open)el.close();},[panel]);
 function open(next:Panel,button:HTMLButtonElement){trigger.current=button;setPanel(next);setNotice("");}
 function close(){dialog.current?.close();setPanel(null);}
 function reset(){setState(resetProfile(preview));setEdited(false);setNotice("Profile demo preferences reset. Cart and favorites unchanged.");close();}
 function toggle(key:"push"|"face"){setState(s=>toggleProfileSetting(s,key));setNotice(key==="push"?"Local notification preference changed. No permission requested or notifications sent.":"Local Face ID switch demo changed. No biometric access or authentication.");}
 return <div className={"shop-screen profile-screen mx-auto flex w-full flex-col "+(state.theme==="Dark"?"profile-dark":"bg-white text-drops-splash")}>
  <main className="profile-main flex-1" aria-labelledby="profile-heading">
   <h1 className="sr-only" id="profile-heading">Profile</h1>
   <header className="profile-header px-4">
    {preview?<ShopImage group="profile" name="avatar" width={48} height={48} variants={[48,96,144]} sizes="48px" className="profile-avatar" alt="Sample portrait from supplied design"/>:<span className="profile-avatar profile-placeholder"><ShopIcon name="profile" size={28}/></span>}
    <div className="profile-identity"><h2>{preview&&!edited?"Uzumali Dayum":state.alias}</h2><p>{preview?"(+1) ••• •••• ••••":"No authenticated account"}</p></div>
    <button type="button" className="profile-edit" onClick={e=>open("Edit profile",e.currentTarget)} aria-haspopup="dialog"><ProfileIcon name="edit" size={16}/>Edit profile</button>
   </header>
   <section className="profile-actions px-4" aria-label="Profile actions">{PROFILE_ACTIONS.map(a=><button type="button" key={a} onClick={e=>open(a,e.currentTarget)} aria-haspopup="dialog"><span className="profile-action-icon"><ProfileIcon name={actionIcons[a]}/></span><span>{a}</span></button>)}</section>
   <section className="profile-settings px-4" aria-labelledby="profile-settings-title"><h2 id="profile-settings-title">General information</h2>
    {PROFILE_SETTINGS.map(label=>{
     const key=label==="Push notifications"?"push":label==="Face ID"?"face":null;
     if(key)return <label className="profile-setting" key={label}><ProfileIcon name={settingIcons[label]} size={20}/><span className="profile-setting-label">{label}</span><input className="profile-switch-input" type="checkbox" role="switch" checked={state[key]} onChange={()=>toggle(key)} aria-describedby="profile-demo-note"/><span className="profile-switch" aria-hidden="true"/></label>;
     return <button type="button" className={"profile-setting"+(label==="Logout"?" profile-logout":"")} key={label} onClick={e=>open(label,e.currentTarget)} aria-haspopup="dialog"><ProfileIcon name={settingIcons[label]} size={20}/><span className="profile-setting-label">{label}</span>{label==="Languages"&&<span className="profile-value">English</span>}{label==="Theme"&&<span className="profile-value">{state.theme}</span>}<ShopIcon name="chevron" size={12}/></button>;
    })}
    <p className="profile-note" id="profile-demo-note">{preview?"Original design preview · sample identity, masked phone and isolated preferences.":"Local demo profile · no personal data collected."} Switches are UI preferences only. Theme applies to this screen. No real account, push permission or biometric access.</p>
    <p className="profile-note" role="status">{notice}</p>
   </section>
  </main>
  <BottomNav active="Profile"/>
  <dialog ref={dialog} className="profile-dialog" aria-labelledby="profile-panel-title" onClose={()=>{setPanel(null);trigger.current?.focus();}} onClick={e=>{if(e.target===e.currentTarget){const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close();}}}>
   {panel&&<><div className="profile-dialog-header"><h2 id="profile-panel-title">{panel}</h2><button type="button" onClick={close} aria-label="Close panel">×</button></div>
    {panel==="Edit profile"?<fieldset className="profile-options"><legend>Choose a non-personal demo alias</legend>{PROFILE_ALIASES.map(alias=><label key={alias}><input type="radio" name="alias" checked={state.alias===alias&&(edited||!preview)} onChange={()=>{setState(s=>setProfileAlias(s,alias));setEdited(true);}}/>{alias}</label>)}<p>No real names, phone numbers or photos can be entered.</p></fieldset>:
     panel==="Theme"?<fieldset className="profile-options"><legend>Local profile appearance</legend>{(["Light","Dark"] as const).map(theme=><label key={theme}><input type="radio" name="theme" checked={state.theme===theme} onChange={()=>setState(s=>setProfileTheme(s,theme))}/>{theme}</label>)}<p>Dark is an additional local UI option; the source design is Light. Other screens are unchanged.</p></fieldset>:
     <p className="profile-panel-copy">{information[panel]}</p>}
    {panel==="My account"&&!preview&&<div className="profile-account-links"><Link href="/cart">Demo cart · {summary.cart} items</Link><Link href="/wishlist">Favorites · {summary.favorites} saved</Link><Link href="/auth/session-expired">Preview session notice</Link></div>}
    {panel==="Order"&&!preview&&<Link className="profile-panel-link" href="/cart">Open demo cart · {summary.cart} items</Link>}
    {panel==="Rating"&&<Link className="profile-panel-link" href={preview?"/review/preview":"/review"}>Open review demo</Link>}
    {panel==="Help"&&<Link className="profile-panel-link" href={preview?"/message/preview":"/message"}>Open sample inbox</Link>}
    {panel==="Logout"?<div className="profile-dialog-actions"><button type="button" onClick={close}>Cancel</button><button type="button" className="profile-reset" onClick={reset}>Reset demo</button></div>:<button type="button" className="profile-dialog-done" onClick={close}>Done</button>}
   </>}
  </dialog>
 </div>;
}
