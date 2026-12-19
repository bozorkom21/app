"use client";
import {useEffect,useId,useRef,useState,type KeyboardEvent,type PointerEvent} from "react";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import type {GalleryImage} from "../shared/product-gallery-model";
import {clampZoom,containImage,distance,doubleTapZoom,isDoubleTap,MAX_ZOOM,MIN_ZOOM,panZoom,pinchZoom,resetZoom,stepZoom,type ZoomPoint,type ZoomSize,type ZoomState} from "../shared/zoom-model";

type Gesture={kind:"pan";point:ZoomPoint;view:ZoomState}|{kind:"pinch";a:ZoomPoint;b:ZoomPoint;view:ZoomState};
const zeroSize:ZoomSize={width:0,height:0};
export function ZoomViewer({image,onSwipe,onPrevious,onNext,photoLabel="Zoomable product photograph",focusOnMount=false}:{image:GalleryImage;onSwipe?:(dx:number,dy:number)=>void;onPrevious?:()=>void;onNext?:()=>void;photoLabel?:string;focusOnMount?:boolean}){
 const viewport=useRef<HTMLDivElement>(null),current=useRef<ZoomState>(resetZoom());
 const pointers=useRef(new Map<number,ZoomPoint>()),gesture=useRef<Gesture|null>(null);
 const start=useRef<{point:ZoomPoint;multi:boolean;moved:boolean}|null>(null),lastTap=useRef<{point:ZoomPoint;time:number}|null>(null);
 const [view,setView]=useState<ZoomState>(resetZoom),[size,setSize]=useState<ZoomSize>(zeroSize),[failed,setFailed]=useState(false);
 const hint=useId(),fit=containImage(size,image);
 useEffect(()=>{
  const node=viewport.current;if(!node)return;
  const measure=()=>{
   const next={width:node.clientWidth,height:node.clientHeight};if(!next.width||!next.height)return;
   setSize(old=>old.width===next.width&&old.height===next.height?old:next);
   const value=clampZoom(current.current,next,containImage(next,image));current.current=value;setView(value);
   pointers.current.clear();gesture.current=null;start.current=null;lastTap.current=null;
  };
  const observer=new ResizeObserver(measure);observer.observe(node);
  return ()=>observer.disconnect();
 },[image]);
 useEffect(()=>{if(focusOnMount)viewport.current?.focus();},[focusOnMount]);
 function geometry(){
  const node=viewport.current;const s=node?{width:node.clientWidth,height:node.clientHeight}:size;
  return {size:s,fit:containImage(s,image)};
 }
 function commit(next:ZoomState){
  current.current=next;setView(next);
 }
 function local(e:PointerEvent<HTMLDivElement>){
  const rect=e.currentTarget.getBoundingClientRect();
  return {x:e.clientX-rect.left-rect.width/2,y:e.clientY-rect.top-rect.height/2};
 }
 function rebase(){
  const points=[...pointers.current.values()];
  gesture.current=points.length===2?{kind:"pinch",a:points[0],b:points[1],view:current.current}:points.length===1?{kind:"pan",point:points[0],view:current.current}:null;
 }
 function down(e:PointerEvent<HTMLDivElement>){
  if(failed||(e.pointerType==="mouse"&&e.button!==0)||pointers.current.size>=2)return;
  const point=local(e);pointers.current.set(e.pointerId,point);e.currentTarget.setPointerCapture(e.pointerId);
  if(pointers.current.size===1)start.current={point,multi:false,moved:false};
  else if(start.current){start.current.multi=true;lastTap.current=null;}
  rebase();
 }
 function move(e:PointerEvent<HTMLDivElement>){
  if(!pointers.current.has(e.pointerId))return;
  const point=local(e);pointers.current.set(e.pointerId,point);
  if(start.current&&distance(start.current.point,point)>10){start.current.moved=true;lastTap.current=null;}
  const g=gesture.current;if(!g)return;
  const {size,fit}=geometry();
  if(g.kind==="pinch"){
   const points=[...pointers.current.values()];if(points.length===2)commit(pinchZoom(g.view,g.a,g.b,points[0],points[1],size,fit));
  }else if(g.view.scale>1)commit(panZoom(g.view,{x:point.x-g.point.x,y:point.y-g.point.y},size,fit));
 }
 function finish(e:PointerEvent<HTMLDivElement>,cancelled=false){
  if(!pointers.current.has(e.pointerId))return;
  const point=local(e),started=start.current;
  pointers.current.delete(e.pointerId);
  if(cancelled){start.current=null;lastTap.current=null;}
  if(!pointers.current.size){
   if(!cancelled&&started&&!started.multi){
    const dx=point.x-started.point.x,dy=point.y-started.point.y,moved=started.moved||distance(started.point,point)>10;
    const {size,fit}=geometry();
    if(!moved){
     const time=e.timeStamp;
     if(isDoubleTap(lastTap.current,point,time)){commit(doubleTapZoom(current.current,point,size,fit));lastTap.current=null;}
     else lastTap.current={point,time};
    }else if(current.current.scale===1)onSwipe?.(dx,dy);
   }
   start.current=null;
  }
  rebase();
 }
 function step(direction:-1|1){const g=geometry();commit(stepZoom(current.current,direction,g.size,g.fit));}
 function reset(){commit(resetZoom());lastTap.current=null;}
 function keyboard(e:KeyboardEvent<HTMLDivElement>){
  if(failed||e.altKey||e.ctrlKey||e.metaKey||(e.shiftKey&&e.key!=="+")||e.target!==e.currentTarget)return;
  if(e.key==="+"||e.key==="="){e.preventDefault();e.stopPropagation();step(1);return;}
  if(e.key==="-"){e.preventDefault();e.stopPropagation();step(-1);return;}
  if(e.key==="0"||e.key==="Home"){e.preventDefault();e.stopPropagation();reset();return;}
  const delta:Record<string,ZoomPoint>={ArrowLeft:{x:40,y:0},ArrowRight:{x:-40,y:0},ArrowUp:{x:0,y:40},ArrowDown:{x:0,y:-40}};
  if(Object.hasOwn(delta,e.key)){
   if(current.current.scale>1){e.preventDefault();e.stopPropagation();const g=geometry();commit(panZoom(current.current,delta[e.key],g.size,g.fit));}
   else if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();e.stopPropagation();if(e.key==="ArrowLeft")onPrevious?.();else onNext?.();}
  }
 }
 return <div className="zoom-viewer">
  <div ref={viewport} className={"zoom-viewport"+(view.scale>1?" zoom-pannable":"")} tabIndex={0} role="group" aria-label={photoLabel} aria-describedby={hint} onKeyDown={keyboard} onPointerDown={down} onPointerMove={move} onPointerUp={e=>finish(e)} onPointerCancel={e=>finish(e,true)} onLostPointerCapture={e=>finish(e,true)} onErrorCapture={()=>setFailed(true)} onDragStart={e=>e.preventDefault()}>
   {!failed?<div className="zoom-image-stage" style={{width:fit.width||"100%",height:fit.height||"100%",transform:"translate(-50%, -50%) translate("+view.x+"px, "+view.y+"px) scale("+view.scale+")"}}><ShopImage group={image.group} name={image.name} width={image.width} height={image.height} variants={image.variants} sizes={Math.max(1,Math.ceil((fit.width||image.width)*view.scale))+"px"} alt={image.alt} className="zoom-photo"/></div>:<div className="gallery-unavailable" role="status"><ShopIcon name="search" size={40}/><p>Photo could not be loaded</p><button type="button" onPointerDown={e=>e.stopPropagation()} onClick={()=>{setFailed(false);reset();}}>Retry photo</button></div>}
  </div>
  <div className="gallery-zoom zoom-controls"><button type="button" aria-label="Zoom out" disabled={failed||view.scale<=MIN_ZOOM} onClick={()=>step(-1)}>−</button><output aria-label="Magnification" aria-live="polite">{Math.round(view.scale*100)}%</output><button type="button" aria-label="Zoom in" disabled={failed||view.scale>=MAX_ZOOM} onClick={()=>step(1)}>+</button><button className="gallery-reset" type="button" disabled={failed||view.scale===1} onClick={reset}>Reset</button></div>
  <p id={hint} className="gallery-note zoom-hint">Pinch or double tap to zoom. Drag to inspect the enlarged photo. Keyboard: + / −, arrows to move, 0 to reset. Original image only.</p>
 </div>;
}
