// Geometry uses viewport-centered CSS pixels and the contained original image aspect ratio.
export type ZoomPoint={x:number;y:number};
export type ZoomSize={width:number;height:number};
export type ZoomState={scale:number;x:number;y:number};
export const MIN_ZOOM=1;
export const MAX_ZOOM=3;
export const resetZoom=():ZoomState=>({scale:1,x:0,y:0});
const finite=(n:number)=>Number.isFinite(n)?n:0;
const positive=(n:number)=>Number.isFinite(n)&&n>0?n:0;
const limit=(n:number,min:number,max:number)=>Math.max(min,Math.min(max,n));
export function clampScale(scale:number){return limit(Number.isFinite(scale)?scale:1,MIN_ZOOM,MAX_ZOOM);}
export function containImage(viewport:ZoomSize,image:ZoomSize):ZoomSize{
 const w=positive(viewport.width),h=positive(viewport.height),iw=positive(image.width),ih=positive(image.height);
 if(!w||!h||!iw||!ih)return {width:0,height:0};
 const ratio=Math.min(w/iw,h/ih);
 return {width:iw*ratio,height:ih*ratio};
}
export function panBounds(viewport:ZoomSize,fit:ZoomSize,scale:number):ZoomPoint{
 const s=clampScale(scale);
 return {x:Math.max(0,(positive(fit.width)*s-positive(viewport.width))/2),y:Math.max(0,(positive(fit.height)*s-positive(viewport.height))/2)};
}
export function clampZoom(view:ZoomState,viewport:ZoomSize,fit:ZoomSize):ZoomState{
 const scale=clampScale(view.scale),bounds=panBounds(viewport,fit,scale);
 if(scale===1)return resetZoom();
 return {scale,x:limit(finite(view.x),-bounds.x,bounds.x),y:limit(finite(view.y),-bounds.y,bounds.y)};
}
export function panZoom(view:ZoomState,delta:ZoomPoint,viewport:ZoomSize,fit:ZoomSize){
 return clampZoom({...view,x:view.x+finite(delta.x),y:view.y+finite(delta.y)},viewport,fit);
}
// Keep the same image point under the moving gesture midpoint, then enforce bounds.
export function zoomAt(view:ZoomState,scale:number,from:ZoomPoint,to:ZoomPoint,viewport:ZoomSize,fit:ZoomSize):ZoomState{
 const base=clampZoom(view,viewport,fit),next=clampScale(scale),ratio=next/base.scale;
 return clampZoom({scale:next,x:finite(to.x)-(finite(from.x)-base.x)*ratio,y:finite(to.y)-(finite(from.y)-base.y)*ratio},viewport,fit);
}
export function midpoint(a:ZoomPoint,b:ZoomPoint):ZoomPoint{return {x:(a.x+b.x)/2,y:(a.y+b.y)/2};}
export function distance(a:ZoomPoint,b:ZoomPoint){return Math.hypot(a.x-b.x,a.y-b.y);}
export function pinchZoom(view:ZoomState,startA:ZoomPoint,startB:ZoomPoint,a:ZoomPoint,b:ZoomPoint,viewport:ZoomSize,fit:ZoomSize){
 const start=distance(startA,startB),end=distance(a,b);
 if(!Number.isFinite(start)||!Number.isFinite(end)||start<1)return clampZoom(view,viewport,fit);
 return zoomAt(view,view.scale*end/start,midpoint(startA,startB),midpoint(a,b),viewport,fit);
}
export function doubleTapZoom(view:ZoomState,point:ZoomPoint,viewport:ZoomSize,fit:ZoomSize){
 return view.scale>1?resetZoom():zoomAt(view,2,point,point,viewport,fit);
}
export function stepZoom(view:ZoomState,direction:-1|1,viewport:ZoomSize,fit:ZoomSize){
 const levels=[1,1.5,2,2.5,3],s=clampScale(view.scale);
 const next=direction===1?levels.find(n=>n>s+1e-6)??3:[...levels].reverse().find(n=>n<s-1e-6)??1;
 return zoomAt(view,next,{x:0,y:0},{x:0,y:0},viewport,fit);
}
export function isDoubleTap(previous:{point:ZoomPoint;time:number}|null,point:ZoomPoint,time:number){
 return !!previous&&Number.isFinite(time)&&time>=previous.time&&time-previous.time<=300&&distance(previous.point,point)<=28;
}
export function isZoomHash(hash:unknown){return hash==="#zoom";}
export function zoomGalleryHref(galleryHref:string,open:boolean){
 // The gallery path comes from GalleryContext. No external redirects or zoom telemetry.
 if(!/^\/product\/[a-z0-9][a-z0-9-]{0,79}\/gallery(?:\?|$)/.test(galleryHref))return "/explore";
 const base=galleryHref.split("#")[0];
 return base+(open?"#zoom":"");
}
