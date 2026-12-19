import Link from "next/link";
import {ShopImage} from "../home/components/shop-image";
import {COMPARISON_ROWS,type ComparisonItem} from "../shared/comparison-model";
export function ComparisonTable({items,productHref,onRemove}:{items:readonly ComparisonItem[];productHref:(id:string)=>string;onRemove:(id:string)=>void}){
 return <div className="comparison-scroll" tabIndex={0} role="region" aria-label="Scrollable product comparison table" aria-describedby="comparison-scroll-hint">
  <table className="comparison-table">
   <caption className="sr-only">Source-backed product comparison. Missing information is marked Not supplied.</caption>
   <thead><tr><th scope="col" className="comparison-label">Attribute</th>{items.map(item=><th scope="col" key={item.product.id}>
    <Link className="comparison-product-link" href={productHref(item.product.id)}>{item.photo&&<ShopImage group={item.photo.group} name={item.photo.name} width={item.photo.width} height={item.photo.height} variants={item.photo.variants} sizes="136px" alt="" className="comparison-photo"/>}<span>{item.title}</span></Link>
    <button type="button" className="comparison-remove" aria-label={"Remove "+item.title+" from comparison"} onClick={()=>onRemove(item.product.id)}>Remove</button>
   </th>)}</tr></thead>
   <tbody>{COMPARISON_ROWS.map(([id,label])=><tr key={id}><th scope="row" className="comparison-label">{label}</th>{items.map(item=>{const cell=item.cells[id];return <td key={item.product.id}>{cell?.status==="known"?<><span>{cell.value}</span><small>{cell.source}</small></>:<span className="comparison-unknown">Not supplied</span>}</td>;})}</tr>)}</tbody>
  </table>
 </div>;
}
