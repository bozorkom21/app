import {productGalleryPath} from "../product/gallery-context";
import {compareHref,validComparisonId} from "../shared/comparison-model";
import {readAvailability} from "../shared/availability-model";
type Params=Pick<URLSearchParams,"get">;
export function compareOriginHref(params:Params,known:readonly string[]){
 const id=params.get("product");
 return validComparisonId(id)&&known.includes(id)?productGalleryPath(id,"details",params):null;
}
export function comparisonBackHref(params:Params,known:readonly string[]){
 const anchor=params.get("compareFrom");
 if(!validComparisonId(anchor)||!known.includes(anchor))return "/compare";
 return compareHref(productGalleryPath(anchor,"details",{get:key=>key==="via"?params.get("compareVia"):key==="state"?params.get("compareState"):params.get(key)}));
}
export function comparisonEntryHref(id:string,params:Params,known:readonly string[]){
 return params.get("via")==="compare"?comparisonBackHref(params,known):compareHref(productGalleryPath(id,"details",params));
}
export function comparisonProductHref(id:string,params:Params,known:readonly string[]){
 if(!known.includes(id))return "/compare";
 const origin=compareOriginHref(params,known),source=new URLSearchParams(origin?.split("?")[1]??"");
 const via=source.get("via");if(via)source.set("compareVia",via);
 source.set("via","compare");
 const anchor=params.get("product");if(origin&&validComparisonId(anchor))source.set("compareFrom",anchor);
 if(origin&&readAvailability(source.get("state"))==="unavailable"){source.set("compareState","unavailable");if(anchor!==id)source.delete("state");}
 return productGalleryPath(id,"details",source);
}
