"use client";
import Link from "next/link";
import {useState} from "react";
import {useSearchParams} from "next/navigation";
import {ShopIcon} from "../home/components/shop-icons";
import {searchCatalog} from "../search/data";
import {COMPARISON_LIMIT} from "../shared/comparison-model";
import {useComparison} from "../shared/use-comparison";
import {comparisonEntryHref} from "../compare/comparison-context";
const known=searchCatalog.map(p=>p.id);
export function ComparisonEntry({id}:{id:string}){
 const params=useSearchParams(),{ready,ids,add,remove}=useComparison(),[notice,setNotice]=useState("");
 const selected=ids.includes(id),full=ids.length>=COMPARISON_LIMIT;
 function toggle(){
  if(selected){setNotice(remove(id)?"Removed from comparison.":"Removed for this page session only.");return;}
  const result=add(id);setNotice(result.status==="added"?(result.persisted?"Added to comparison.":"Added in memory; storage unavailable."):result.status==="limit"?"Compare up to four products.":result.status==="duplicate"?"Already in comparison.":"Product not available in catalog.");
 }
 return <section className="compare-entry px-4" aria-label="Product comparison">
  <button type="button" disabled={!ready||(!selected&&full)} aria-pressed={selected} onClick={toggle}><ShopIcon name="specifications" size={20}/>{selected?"Remove from compare":"Add to compare"}</button>
  <Link href={comparisonEntryHref(id,params,known)}>Compare ({ids.length}/{COMPARISON_LIMIT})<ShopIcon name="chevron" size={14}/></Link>
  <p role="status">{notice||(!ready?"Loading comparison…":full&&!selected?"Comparison is full. Remove a product to add another.":"Compare documented catalog information.")}</p>
 </section>;
}
