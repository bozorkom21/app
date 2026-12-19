import {galleryPath} from "../shared/product-gallery-model";
import {readAvailability,withAvailabilityState} from "../shared/availability-model";
import {readSearchQuery} from "../shared/search-model";
import {readFilters,encodeFilters} from "../shared/filter-model";
import {readSortMode} from "../shared/sort-model";
import {parseCategoryId} from "../shared/category-model";
import {filterOptions} from "../search/filter-data";

export function productGalleryPath(id:string,destination:"details"|"gallery",params:Pick<URLSearchParams,"get">){
 return withAvailabilityState(galleryPath(id,destination,params,{query:readSearchQuery,filter:raw=>encodeFilters(readFilters(raw,filterOptions)),sort:readSortMode,category:parseCategoryId}),readAvailability(params.get("state")));
}
