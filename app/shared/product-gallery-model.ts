// Each existing detail photograph is a single image; responsive variants are not angles.
import type {Product} from "../home/data";
export type GalleryImage={id:string;group:NonNullable<Product["assetGroup"]>|"review";name:string;width:number;height:number;variants:readonly number[];alt:string};
export function galleryImages(product:Product,courtId:string,title:string):GalleryImage[]{
 if(product.id===courtId)return [{id:"court-hero",group:"product",name:"court-hero",width:308,height:132,variants:[308,616,924],alt:title}];
 if(!Number.isSafeInteger(product.asset)||product.asset<0)return [];
 return [{id:product.id+"-photo",group:product.assetGroup??"home",name:"product-"+product.asset,width:172,height:164,variants:[172,344,516],alt:title}];
}
export function galleryIndex(index:number,length:number){
 if(!Number.isSafeInteger(length)||length<=0)return 0;
 return Math.max(0,Math.min(length-1,Number.isSafeInteger(index)?index:0));
}
export function gallerySwipe(index:number,length:number,dx:number,dy:number,zoom:number){
 if(length<=1||zoom!==1||!Number.isFinite(dx)||!Number.isFinite(dy)||Math.abs(dx)<48||Math.abs(dx)<=Math.abs(dy)*1.5)return galleryIndex(index,length);
 return galleryIndex(index+(dx<0?1:-1),length);
}
export const GALLERY_ZOOM_LEVELS=[1,1.5,2,3] as const;
export type GalleryZoom=typeof GALLERY_ZOOM_LEVELS[number];
export function stepGalleryZoom(zoom:GalleryZoom,direction:-1|1):GalleryZoom{
 const index=GALLERY_ZOOM_LEVELS.indexOf(zoom);
 return GALLERY_ZOOM_LEVELS[galleryIndex(Math.max(0,index)+direction,GALLERY_ZOOM_LEVELS.length)];
}
type ContextPolicy={query:(raw:unknown)=>string;filter:(raw:unknown)=>string;sort:(raw:unknown)=>string;category:(raw:unknown)=>string|null};
const views=["search","results","category","brand","arrivals","viewed"];
export function galleryPath(id:string,destination:"details"|"gallery",source:Pick<URLSearchParams,"get">,policy:ContextPolicy){
 if(!/^[a-z0-9][a-z0-9-]{0,79}$/.test(id))return "/explore";
 const path="/product/"+id+(destination==="gallery"?"/gallery":"");
 const via=source.get("via"),params=new URLSearchParams();
 if(!via||!views.includes(via))return path;
 params.set("via",via);
 params.set("from",source.get("from")==="explore"?"explore":"home");
 const q=policy.query(source.get("q"));if(q)params.set("q",q);
 if(via==="category"){
  const category=policy.category(source.get("category"));if(category)params.set("category",category);
  const cq=policy.query(source.get("cq"));if(cq)params.set("cq",cq);
 }
 if(via==="brand"){
  const brand=source.get("brand");if(brand&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(brand))params.set("brand",brand);
  const bq=policy.query(source.get("bq"));if(bq)params.set("bq",bq);
 }
 const token=policy.filter(source.get("f"));if(token)params.set("f",token);
 const sort=policy.sort(source.get("sort"));if(sort&&sort!=="default")params.set("sort",sort);
 return path+"?"+params.toString();
}
