import {CART_PRODUCT_ID,CART_SIZES} from "../shared/cart-model";
import {filterOptions} from "../search/filter-data";
import {sizeGuideFor} from "../shared/size-guide-model";

export function productSizeGuide(productId:string){
 return sizeGuideFor(productId,filterOptions.sizeEvidence,CART_PRODUCT_ID,CART_SIZES);
}
