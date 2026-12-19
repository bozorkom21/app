"use client";
import {useState,type DragEvent,type FormEvent} from "react";
import {ProductCard} from "../home/components/product-card";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {BottomNav} from "../home/components/bottom-nav";
import {useDemoFavorites} from "../home/components/use-demo-favorites";
import type {Product} from "../home/data";
import {toggleFavorite,createCollection,moveFavorite,deleteCollection,ungrouped,type WishlistState,type Collection} from "../shared/wishlist-model";

export type Preview="initial"|"drag"|"folder";
const sampleIds=["adidas-stadt","spencer","adidas-courtbl","vans-knu"];
function fixture(preview:Preview|undefined):WishlistState{
 return {favorites:sampleIds,collections:preview==="initial"||!preview?[]:[{id:"summer",name:"Summer sneakers",items:["adidas-stadt","adidas-courtbl",...(preview==="drag"?["spencer"]:[])]}]};
}
function DecorativeTiles(){
 return <>{[0,1,2,3].map(i=><ShopImage key={i} group="wishlist" name={"decor-"+i} width={44} height={44} variants={[44,88,132]} sizes="44px" className={"wishlist-decor decor-"+i}/>)}</>;
}
function CollectionCover({folder,products,original=false}:{folder:Collection;products:readonly Product[];original?:boolean}){
 return <div className="collection-cover">{Array.from({length:4},(_,i)=>{
  const p=products.find(p=>p.id===folder.items[i]);
  if(original&&i<3)return <ShopImage key={i} group="wishlist" name={"cover-"+i} width={85} height={77} variants={[85,170,255]} sizes="85px" className="collection-thumb"/>;
  return p?<ShopImage key={i} group={p.assetGroup} name={"product-"+p.asset} width={172} height={164} variants={[172,344,516]} sizes="85px" className="collection-thumb"/>:<span key={i} className="collection-slot" aria-hidden="true">{i===Math.min(folder.items.length,3)?"+":""}</span>;
 })}</div>;
}
export function WishlistFlow({products,preview}:{products:readonly Product[];preview?:Preview}){
 const shared=useDemoFavorites();
 const [local,setLocal]=useState(()=>fixture(preview));
 const [folderId,setFolderId]=useState<string|null>(preview==="folder"?"summer":null);
 const [creating,setCreating]=useState(false),[name,setName]=useState("");
 const [moving,setMoving]=useState<string|null>(preview==="drag"?"adidas-stadt":null);
 const [notice,setNotice]=useState("");
 const [adding,setAdding]=useState(false);
 const state=preview?local:shared.state;
 const folder=state.collections.find(f=>f.id===folderId);
 const list=(folder?folder.items:preview==="drag"?state.favorites:ungrouped(state)).flatMap(id=>{const p=products.find(p=>p.id===id);return p?[p]:[];});
 function toggle(id:string){if(preview)setLocal(s=>toggleFavorite(s,id));else shared.toggle(id);setNotice("Removed from wishlist.");}
 function create(e:FormEvent<HTMLFormElement>){
  e.preventDefault();const title=name.trim();if(!title)return;
  const id="collection-"+crypto.randomUUID();
  const next=createCollection(state,id,title);
  if(next===state){setNotice("Choose a different collection name.");return;}
  if(preview)setLocal(next);else shared.create(id,title);
  setCreating(false);setName("");setNotice("Collection created.");
 }
 function move(id:string,target:string|null){
  if(!state.favorites.includes(id)||(target!==null&&!state.collections.some(f=>f.id===target)))return;
  if(preview)setLocal(s=>moveFavorite(s,id,target));else shared.move(id,target);
  setMoving(null);setAdding(false);setNotice(target?"Moved to collection.":"Moved to ungrouped wishlist.");
 }
 function drop(e:DragEvent,target:string|null){
  e.preventDefault();const id=e.dataTransfer.getData("application/x-drops-favorite");if(id)move(id,target);
 }
 function removeFolder(){
  if(!folder)return;if(preview)setLocal(s=>deleteCollection(s,folder.id));else shared.removeCollection(folder.id);
  setFolderId(null);setNotice("Collection removed. Its products remain saved.");
 }
 return <div className="shop-screen wishlist-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="wishlist-header px-4">
   {folder&&<button type="button" className="wish-icon" aria-label="Back to wishlist" onClick={()=>{setFolderId(null);setAdding(false);}}>‹</button>}
   <h1 className={folder?"folder-title":""}>{folder?.name||"Wishlist"}</h1>
   {moving?<button type="button" className="wish-cancel" onClick={()=>setMoving(null)}>Cancel</button>:folder?<button type="button" className="wish-icon" aria-label="Delete collection, keep favorites" onClick={removeFolder}>×</button>:null}
  </header>
  <main className="wishlist-main flex-1 px-4">
   {preview&&<p className="wish-preview-note">Design preview · changes here do not affect your saved wishlist.</p>}
   {!folder&&<div className={"wishlist-collections"+(state.collections.length?" has-collections":"")}>
    {state.collections.map(f=><button type="button" className="collection-card" key={f.id} onClick={()=>moving?move(moving,f.id):setFolderId(f.id)} onDragOver={e=>e.preventDefault()} onDrop={e=>drop(e,f.id)} aria-label={moving?"Move selected product to "+f.name:"Open "+f.name}>
     <CollectionCover folder={f} products={products} original={preview==="drag"&&f.id==="summer"}/><span className="collection-name">{f.name}</span>
    </button>)}
    <button type="button" className="collection-create" onClick={()=>setCreating(v=>!v)}><DecorativeTiles/><span className="collection-create-label">{state.collections.length?<span aria-hidden="true">+</span>:<>+ Create collection</>}</span><span className="sr-only">{state.collections.length?"Create collection":""}</span></button>
   </div>}
   {creating&&!folder&&<form className="wish-form" onSubmit={create}><label htmlFor="collection-name">Collection name</label><input id="collection-name" placeholder="Summer sneakers" maxLength={60} value={name} onChange={e=>setName(e.target.value)} required/><div className="wish-form-actions"><button type="submit" disabled={!name.trim()}>Create collection</button><button type="button" onClick={()=>setCreating(false)}>Cancel</button></div></form>}
   {moving&&<div className="wish-move-panel"><p>Move {products.find(p=>p.id===moving)?.name||"selected product"} to:</p><div className="wish-form-actions">{state.collections.map(f=><button type="button" key={f.id} onClick={()=>move(moving,f.id)}>{f.name}</button>)}<button type="button" onClick={()=>move(moving,null)}>Ungrouped</button></div></div>}
   <p role="status" className="wish-status">{notice}</p>
   <div className="wishlist-grid" onDragOver={e=>{if(!folder)e.preventDefault();}} onDrop={e=>{if(!folder)drop(e,null);}}>
    {list.map((p,i)=><div key={p.id} className={"wish-product"+(moving===p.id?" wish-moving":"")} draggable onDragStart={e=>{e.dataTransfer.setData("application/x-drops-favorite",p.id);e.dataTransfer.effectAllowed="move";setMoving(p.id);}} onDragEnd={()=>setMoving(null)}>
      <ProductCard product={p} favorite onFavorite={()=>toggle(p.id)} lazy={i>=2}/>
      <button type="button" className="wish-move" aria-label={"Move "+p.name} onClick={()=>setMoving(old=>old===p.id?null:p.id)}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="M2 5h12M11 2l3 3-3 3M14 11H2m3-3-3 3 3 3"/></svg>Move</button>
    </div>)}
    {folder&&<button type="button" className="folder-add" aria-label="Add saved product to collection" onClick={()=>setAdding(v=>!v)}><span>+</span></button>}
   </div>
   {adding&&folder&&<div className="wish-move-panel"><h2>Add saved products</h2>{state.favorites.filter(id=>!folder.items.includes(id)).flatMap(id=>{const p=products.find(p=>p.id===id);return p?[<button className="wish-add-row" key={id} type="button" onClick={()=>move(id,folder.id)}>{p.name} <span>+</span></button>]:[];})}{state.favorites.every(id=>folder.items.includes(id))&&<p>No other saved products. Add favorites from Home or Explore.</p>}</div>}
   {!folder&&!list.length&&<p className="home-empty">No ungrouped favorites. Save shoes using the <ShopIcon name="favorite" size={16}/> button in the catalog.</p>}
  </main>
  {!folder&&<BottomNav active="Wishlist"/>}
 </div>;
}
