// Source size labels are not conversions, fit advice or live inventory.
import type {SizeEvidence} from "./filter-model";
export type SizeGuideSource="variant-selector"|"cart-example"|"none";
export type SizeGuide={productId:string;source:SizeGuideSource;confirmed:number[];disabled:number[]};
export function sizeGuideFor(productId:string,evidence:SizeEvidence,selectorId:string,selectorSizes:readonly number[]):SizeGuide{
 const valid=(n:number)=>Number.isSafeInteger(n)&&n>0;
 const confirmed=Object.hasOwn(evidence,productId)?[...new Set(evidence[productId].filter(valid))].sort((a,b)=>a-b):[];
 if(productId===selectorId&&confirmed.length){
  const listed=[...new Set(selectorSizes.filter(valid))].sort((a,b)=>a-b);
  const known=confirmed.filter(n=>listed.includes(n));
  if(known.length)return {productId,source:"variant-selector",confirmed:known,disabled:listed.filter(n=>!known.includes(n))};
  return {productId,source:"none",confirmed:[],disabled:[]};
 }
 return {productId,source:confirmed.length?"cart-example":"none",confirmed,disabled:[]};
}
export function isSizeGuideHash(hash:unknown){return hash==="#size-guide";}
export function sizeGuideHref(productHref:string,open:boolean){
 const base=productHref.split("#")[0];
 if(!/^\/product\/[a-z0-9][a-z0-9-]{0,79}(?:\?|$)/.test(base))return "/explore";
 return base+(open?"#size-guide":"");
}
export const FOOT_MEASUREMENT_STEPS=[
 "Place a sheet of paper on a flat floor with one edge against a wall.",
 "Stand on the paper with your heel against the wall. Keep your weight on the foot.",
 "Mark the tip of your longest toe. Measure the straight distance from the wall to that mark.",
 "Repeat for the other foot. Keep both measurements for comparison with a verified product-specific size chart."
] as const;
