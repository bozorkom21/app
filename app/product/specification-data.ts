import type {Product} from "../home/data";
import {productTitle} from "./data";
import {allBrands} from "../brands/data";
import {categoryEntries} from "../categories/data";
import {findBrand} from "../shared/brand-model";
import {CART_PRODUCT_ID,CART_COLORS} from "../shared/cart-model";
import {productSizeGuide} from "./size-guide-data";
import {specificationFor} from "../shared/specification-model";

export function productSpecification(product:Product){
 return specificationFor(product,productTitle(product),findBrand(allBrands,product.brandId),categoryEntries,productSizeGuide(product.id),CART_PRODUCT_ID,CART_COLORS);
}
