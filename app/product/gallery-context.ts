import {validComparisonId} from "../shared/comparison-model";
import {galleryPath} from "../shared/product-gallery-model";
import {readAvailability,withAvailabilityState} from "../shared/availability-model";
import {readSearchQuery} from "../shared/search-model";
import {readFilters,encodeFilters} from "../shared/filter-model";
import {readSortMode} from "../shared/sort-model";
import {parseCategoryId} from "../shared/category-model";
import {filterOptions} from "../search/filter-data";

export function productGalleryPath(id:string,destination:"details"|"gallery",params:Pick<URLSearchParams,"get">){
 const policy={query:readSearchQuery,filter:(raw:unknown)=>encodeFilters(readFilters(raw,filterOptions)),sort:readSortMode,category:parseCategoryId};
 if(params.get("via")==="compare"){
  const original=galleryPath(id,destination,{get:key=>key==="via"?params.get("compareVia"):params.get(key)},policy);
  if(original==="/explore")return original;
  const [path,query=""]=original.split("?"),safe=new URLSearchParams(query);
  const via=safe.get("via");if(via)safe.set("compareVia",via);
  safe.set("via","compare");
  const anchor=params.get("compareFrom");if(validComparisonId(anchor))safe.set("compareFrom",anchor);
  if(readAvailability(params.get("compareState"))==="unavailable")safe.set("compareState","unavailable");
  return withAvailabilityState(path+"?"+safe.toString(),readAvailability(params.get("state")));
 }
 return withAvailabilityState(galleryPath(id,destination,params,policy),readAvailability(params.get("state")));
}
