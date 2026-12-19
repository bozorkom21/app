"use client";
import {useEffect,useRef,useState,type KeyboardEvent,type TouchEvent} from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {DetailIcon} from "./icons";
import {galleryIndex,gallerySwipe,stepGalleryZoom,type GalleryImage,type GalleryZoom} from "../shared/product-gallery-model";
import {productGalleryPath} from "./gallery-context";
import {ZoomViewer} from "./zoom-viewer";
import {isZoomHash,zoomGalleryHref} from "../shared/zoom-model";

export function ProductGallery({id,title,images}:{id:string;title:string;images:readonly GalleryImage[]}){
 const params=useSearchParams(),backHref=productGalleryPath(id,"details",params),galleryHref=productGalleryPath(id,"gallery",params);
 const [zoomSession,setZoomSession]=useState(0);
 const [index,setIndex]=useState(0),[zoom,setZoom]=useState<GalleryZoom>(1),[failed,setFailed]=useState<string[]>([]);
 const modal=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),touch=useRef<{x:number;y:number}|null>(null);
 const count=images.length,position=galleryIndex(index,count),image=images[position],multiple=count>1;
 function select(next:number){
  const target=galleryIndex(next,count);
  if(target!==position){setIndex(target);setZoom(1);}
 }
 function keydown(e:KeyboardEvent<HTMLElement>){
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(e.key==="ArrowLeft"&&multiple&&zoom===1){e.preventDefault();select(position-1);}
  if(e.key==="ArrowRight"&&multiple&&zoom===1){e.preventDefault();select(position+1);}
 }
 function touchStart(e:TouchEvent<HTMLDivElement>){
  touch.current=multiple&&zoom===1&&e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;
 }
 function touchEnd(e:TouchEvent<HTMLDivElement>){
  const start=touch.current;touch.current=null;
  if(!start||!e.changedTouches.length)return;
  select(gallerySwipe(position,count,e.changedTouches[0].clientX-start.x,e.changedTouches[0].clientY-start.y,zoom));
 }
 // Hash is a UI state of the existing gallery, not a new page or tracking parameter.
 useEffect(()=>{
  function sync(){const node=modal.current;if(!node)return;if(isZoomHash(window.location.hash)&&count>0){if(!node.open)node.showModal();}else if(node.open)node.close();}
  sync();window.addEventListener("hashchange",sync);window.addEventListener("popstate",sync);
  return ()=>{window.removeEventListener("hashchange",sync);window.removeEventListener("popstate",sync);};
 },[count]);
 function open(){if(!modal.current?.open){window.history.replaceState(window.history.state,"",zoomGalleryHref(galleryHref,true));modal.current?.showModal();}}
 function close(){modal.current?.close();}
 function closed(){
  if(isZoomHash(window.location.hash))window.history.replaceState(window.history.state,"",zoomGalleryHref(galleryHref,false));
  setZoomSession(s=>s+1);trigger.current?.focus();
 }
 function viewport(full:boolean){
  return <div className={"gallery-viewport"+(multiple&&zoom===1?" gallery-swipe":"")} tabIndex={0} aria-label={zoom>1?"Zoomed photograph, scroll to inspect":"Product photograph"} onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={()=>{touch.current=null;}} onErrorCapture={()=>{if(image)setFailed(old=>old.includes(image.id)?old:[...old,image.id]);}}>
   {image&&!failed.includes(image.id)?<div className="gallery-image-stage" style={{width:zoom*100+"%"}}>
    <ShopImage key={image.id} group={image.group} name={image.name} width={image.width} height={image.height} variants={image.variants} sizes={full?"(max-width: 900px) "+zoom*100+"vw, "+zoom*900+"px":"(max-width:430px) "+zoom*100+"vw, "+zoom*398+"px"} alt={image.alt} className="gallery-photo" priority={!full}/>
   </div>:<div className="gallery-unavailable" role="status"><ShopIcon name="search" size={40}/><p>{image?"Photo could not be loaded":"No confirmed photographs"}</p>{image&&<button type="button" onClick={()=>setFailed(old=>old.filter(key=>key!==image.id))}>Retry photo</button>}</div>}
  </div>;
 }
 function navigation(){
  return multiple?<div className="gallery-navigation"><button type="button" aria-label="Previous photograph" disabled={position===0} onClick={()=>select(position-1)}><DetailIcon name="back"/></button><div className="gallery-thumbnails">{images.map((photo,i)=><button key={photo.id} type="button" aria-label={"View photograph "+(i+1)} aria-pressed={i===position} onClick={()=>select(i)}><ShopImage group={photo.group} name={photo.name} width={photo.width} height={photo.height} variants={photo.variants} sizes="56px" alt="" className="gallery-thumbnail" lazy/></button>)}</div><button type="button" aria-label="Next photograph" disabled={position===count-1} onClick={()=>select(position+1)}><ShopIcon name="chevron" size={20}/></button></div>:null;
 }
 function tools(){
  return image&&!failed.includes(image.id)?<div className="gallery-zoom"><button type="button" aria-label="Zoom out" disabled={zoom===1} onClick={()=>setZoom(z=>stepGalleryZoom(z,-1))}>−</button><output aria-live="polite">{Math.round(zoom*100)}%</output><button type="button" aria-label="Zoom in" disabled={zoom===3} onClick={()=>setZoom(z=>stepGalleryZoom(z,1))}>+</button><button type="button" className="gallery-reset" disabled={zoom===1} onClick={()=>setZoom(1)}>Reset</button></div>:null;
 }
 const counter=(count?position+1:0)+" / "+count;
 return <div className="shop-screen gallery-screen mx-auto flex w-full flex-col bg-white text-drops-splash" onKeyDown={keydown}>
  <header className="gallery-header"><Link href={backHref} aria-label="Back to product details" className="gallery-icon-button"><DetailIcon name="back"/></Link><h1>Product Gallery</h1><span className="gallery-counter" role="status">{counter}</span></header>
  <main className="gallery-main flex-1">
   <h2>{title}</h2>
   {viewport(false)}
   {navigation()}
   {tools()}
   {image&&<button ref={trigger} type="button" className="gallery-full-button" onClick={open} aria-haspopup="dialog">Full screen / Zoom</button>}
   <p className="gallery-note">{count===1?"One original photograph is available. No other angles or 360° view were supplied.":count===0?"No original photographs are available for this product.":"Only confirmed original photographs are shown. Swipe or use the arrow controls to change photo."} Magnification enlarges the existing image; it does not add detail.</p>
  </main>
  <dialog ref={modal} className="gallery-full-dialog" aria-label={"Full screen photo of "+title} onClose={closed}>
   <div className="gallery-full-layout">
    <header className="gallery-full-header"><span role="status">{counter}</span><button type="button" className="gallery-icon-button" aria-label="Close full screen" onClick={close}>×</button></header>
    <div className="gallery-full-body">{image&&<ZoomViewer key={image.id+":"+zoomSession} image={image} onSwipe={multiple?(dx,dy)=>select(gallerySwipe(position,count,dx,dy,1)):undefined} onPrevious={multiple?()=>select(position-1):undefined} onNext={multiple?()=>select(position+1):undefined}/>}{navigation()}</div>
   </div>
  </dialog>
 </div>;
}
