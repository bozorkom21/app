// Catalog labels and documented demo choices are not manufacturer specifications.
import type {Product} from "../home/data";
import type {CategoryGroup} from "./category-model";
import type {BrandEntry} from "./brand-model";
import type {SizeGuide} from "./size-guide-model";
export type SpecificationSource="catalog"|"title-classification"|"variant-selector"|"cart-example";
export type SpecificationRow={id:string;label:string;status:"known";value:string;source:SpecificationSource}|{id:string;label:string;status:"unknown"};
export type SpecificationGroup={id:"catalog"|"variants"|"technical";title:string;rows:SpecificationRow[]};
export type Specification={productId:string;groups:SpecificationGroup[];knownCount:number;technicalCount:number};
const unknown=(id:string,label:string):SpecificationRow=>({id,label,status:"unknown"});
function known(id:string,label:string,value:string,source:SpecificationSource):SpecificationRow{
 const clean=value.trim();return clean?{id,label,status:"known",value:clean,source}:unknown(id,label);
}
const technicalFields=[
 ["materials","Materials and construction"],["weight","Weight"],["dimensions","Physical dimensions"],
 ["country","Country of manufacture"],["technology","Technologies"],["certification","Certifications"],["warranty","Warranty"]
] as const;
export const SPECIFICATION_SOURCE_LABELS:Record<SpecificationSource,string>={
 catalog:"Original catalog", "title-classification":"Catalog labels based on title", "variant-selector":"Original demo selector", "cart-example":"Original cart example only"
};
export function specificationFor(product:Product,title:string,brand:BrandEntry|undefined,categories:readonly CategoryGroup[],guide:SizeGuide,selectorId:string,selectorColors:readonly string[]):Specification{
 const brandMatches=brand?.id===product.brandId&&brand.productIds.includes(product.id);
 const categoryLabels=[...new Set(categories.filter(c=>c.productIds.includes(product.id)).map(c=>c.label))];
 const sameGuide=guide.productId===product.id;
 const selector=sameGuide&&guide.source==="variant-selector"&&product.id===selectorId;
 const cartExample=sameGuide&&guide.source==="cart-example"&&product.id!==selectorId;
 const sizes=selector||cartExample?[...new Set(guide.confirmed.filter(s=>Number.isSafeInteger(s)&&s>0))].sort((a,b)=>a-b):[];
 const colors=selector?[...new Set(selectorColors.map(c=>c.trim()).filter(Boolean))]:[];
 const rows:SpecificationRow[]=[
  known("name","Product name",title,"catalog"),
  known("brand","Brand",brandMatches?brand.label:product.brand,"catalog"),
  known("categories","Catalog categories",categoryLabels.join(" · "),"title-classification")
 ];
 const variants:SpecificationRow[]=[
  known("sizes","Documented size labels",sizes.join(", "),selector?"variant-selector":"cart-example"),
  known("colors","Documented color options",colors.join(", "),"variant-selector")
 ];
 const technical=technicalFields.map(([id,label])=>unknown(id,label));
 const groups:SpecificationGroup[]=[{id:"catalog",title:"Catalog information",rows},{id:"variants",title:"Documented variants",rows:variants},{id:"technical",title:"Technical specifications",rows:technical}];
 return {productId:product.id,groups,knownCount:groups.flatMap(g=>g.rows).filter(r=>r.status==="known").length,technicalCount:technical.filter(r=>r.status==="known").length};
}
export function isSpecificationsHash(hash:unknown){return hash==="#specifications";}
export function specificationsHref(productHref:string,open:boolean){
 const base=productHref.split("#")[0];
 if(!/^\/product\/[a-z0-9][a-z0-9-]{0,79}(?:\?|$)/.test(base))return "/explore";
 return base+(open?"#specifications":"");
}
