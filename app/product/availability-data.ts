import type {Product} from "../home/data";
import {searchCatalog} from "../search/data";
import {categoryEntries} from "../categories/data";
import {allBrands} from "../brands/data";
import {arrivalProducts} from "../new-arrivals/data";
import {alternativeScope,relatedAlternatives} from "../shared/availability-model";
export type AvailabilityQuery=Record<string,string|string[]|undefined>;
const first=(value:string|string[]|undefined)=>Array.isArray(value)?value[0]:value;
export function productAlternatives(product:Product,params:AvailabilityQuery){
 const scope=alternativeScope(product,first(params.via),first(params.category),first(params.brand),categoryEntries,allBrands,arrivalProducts.map(p=>p.id));
 return relatedAlternatives(product,searchCatalog,categoryEntries,allBrands,scope);
}
