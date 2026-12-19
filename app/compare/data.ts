import {catalog,courtId,productTitle} from "../product/data";
import {galleryImages} from "../shared/product-gallery-model";
import {productSpecification} from "../product/specification-data";
import {productReviewEvidence} from "../product/product-review-data";
import {SPECIFICATION_SOURCE_LABELS} from "../shared/specification-model";
import {priceCents} from "../shared/filter-model";
import {comparisonItem} from "../shared/comparison-model";
export const comparisonCatalog=catalog.map(product=>{
 const title=productTitle(product);
 return comparisonItem({...product,name:title},title,galleryImages(product,courtId,title)[0],productSpecification(product),productReviewEvidence(product.id),priceCents,SPECIFICATION_SOURCE_LABELS);
});
