"use client";
import {useId,useRef,useState,type KeyboardEvent,type TouchEvent} from "react";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {DetailIcon} from "./icons";
import {ZoomViewer} from "./zoom-viewer";
import {galleryIndex,gallerySwipe} from "../shared/product-gallery-model";
import type {ReviewMediaState} from "../shared/review-media-model";

export function ReviewMediaViewer({media}:{media:ReviewMediaState}){
 const [index,setIndex]=useState(0),[full,setFull]=useState(false),[failed,setFailed]=useState<string[]>([]);
 const modal=useRef<HTMLDialogElement>(null),trigger=useRef<HTMLButtonElement>(null),touch=useRef<{x:number;y:number}|null>(null);
 const heading=useId(),dialogHeading=useId();
 const count=media.photos.length,position=galleryIndex(index,count),image=media.photos[position]?.image,multiple=count>1;
 function select(next:number){setIndex(galleryIndex(next,count));}
 function previous(){setIndex(i=>galleryIndex(i-1,count));}
 function next(){setIndex(i=>galleryIndex(i+1,count));}
 function swipe(dx:number,dy:number){setIndex(i=>gallerySwipe(i,count,dx,dy,1));}
 function keyboard(e:KeyboardEvent<HTMLDivElement>){
  if(!multiple||e.target!==e.currentTarget||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(e.key==="ArrowLeft"){e.preventDefault();previous();}
  if(e.key==="ArrowRight"){e.preventDefault();next();}
 }
 function touchStart(e:TouchEvent<HTMLDivElement>){touch.current=multiple&&e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null;}
 function touchEnd(e:TouchEvent<HTMLDivElement>){const start=touch.current;touch.current=null;if(start&&e.changedTouches.length)swipe(e.changedTouches[0].clientX-start.x,e.changedTouches[0].clientY-start.y);}
 function open(){if(!image||modal.current?.open)return;modal.current?.showModal();setFull(true);}
 function closed(){setFull(false);trigger.current?.focus();}
 function navigation(thumbnails:boolean){
  return multiple?<div className="gallery-navigation"><button type="button" aria-label="Previous review photo" disabled={position===0} onClick={previous}><DetailIcon name="back"/></button>
   {thumbnails?<div className="gallery-thumbnails">{media.photos.map((photo,i)=><button key={photo.id} type="button" aria-label={"View review photo "+(i+1)} aria-pressed={i===position} onClick={()=>select(i)}><ShopImage group={photo.image.group} name={photo.image.name} width={photo.image.width} height={photo.image.height} variants={photo.image.variants} sizes="58px" alt="" className="gallery-thumbnail" lazy/></button>)}</div>:<span className="gallery-counter">{position+1} / {count}</span>}
   <button type="button" aria-label="Next review photo" disabled={position===count-1} onClick={next}><ShopIcon name="chevron" size={20}/></button></div>:null;
 }
 const counter=(count?position+1:0)+" / "+count;
 return <section className="review-media-viewer" aria-labelledby={heading}>
  <div className="review-media-heading"><h2 id={heading}>Review photos</h2><span className="gallery-counter" role="status">{counter}</span></div>
  {media.status!=="available"||!image?<div className="product-review-empty review-detail-empty">
   <ShopIcon name="message" size={36}/>
   <h3>{media.status==="unavailable"?"Review media unavailable":media.status==="empty"?"No review photos":"Review photo information not supplied"}</h3>
   <p>{media.status==="unavailable"?"No confirmed published review is available for this request.":media.status==="empty"?"The confirmed source record contains no photographs.":"The supplied source does not confirm photographs for this review."}</p>
   <p>No product photos or Add Review draft images are used as review media.</p>
  </div>:<>
   <div className={"review-media-preview"+(multiple?" gallery-swipe":"")} tabIndex={multiple?0:undefined} aria-label="Review photograph" onKeyDown={keyboard} onTouchStart={touchStart} onTouchEnd={touchEnd} onTouchCancel={()=>{touch.current=null;}} onErrorCapture={()=>setFailed(old=>old.includes(image.id)?old:[...old,image.id])}>
    {failed.includes(image.id)?<div className="gallery-unavailable" role="status"><p>Photo could not be loaded</p><button type="button" onClick={()=>setFailed(old=>old.filter(id=>id!==image.id))}>Retry photo</button></div>:<ShopImage group={image.group} name={image.name} width={image.width} height={image.height} variants={image.variants} sizes="(max-width:430px) calc(100vw - 32px), 398px" alt={image.alt} className="review-media-photo"/>}
   </div>
   {navigation(true)}
   <button ref={trigger} type="button" className="gallery-full-button" aria-haspopup="dialog" onClick={open}>Full screen / Zoom</button>
   <p className="product-review-note">Only source-confirmed review photographs are shown. Responsive image sizes are not separate photos.</p>
   <dialog ref={modal} className="gallery-full-dialog review-media-dialog" aria-labelledby={dialogHeading} onClose={closed}>
    <div className="gallery-full-layout"><header className="gallery-full-header"><h2 id={dialogHeading}>Review photo <span role="status">{counter}</span></h2><button type="button" className="gallery-icon-button" aria-label="Close full screen" onClick={()=>modal.current?.close()}>×</button></header>
    <div className="gallery-full-body">{full&&<ZoomViewer key={image.id} image={image} photoLabel="Zoomable review photograph" focusOnMount onSwipe={multiple?swipe:undefined} onPrevious={multiple?previous:undefined} onNext={multiple?next:undefined}/>}{navigation(false)}</div></div>
   </dialog>
  </>}
 </section>;
}
