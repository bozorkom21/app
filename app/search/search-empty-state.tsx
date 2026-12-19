import Link from "next/link";
import {ShopIcon} from "../home/components/shop-icons";
import {ShopImage} from "../home/components/shop-image";
import type {SearchAlternative} from "../shared/search-model";

type SearchEmptyStateProps={
 alternatives:readonly SearchAlternative[];
 onEdit:()=>void;
 clearHref:string;
 browseHref:string;
 onChoose:(query:string)=>void;
};
export function SearchEmptyState({alternatives,onEdit,clearHref,browseHref,onChoose}:SearchEmptyStateProps){
 return <div className="search-empty-state">
  <div className="search-empty-intro">
   <svg className="search-empty-art" width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden="true" focusable="false">
    <circle cx="60" cy="60" r="60" fill="#F6F6F6"/>
    <circle cx="51" cy="51" r="24" stroke="#1B1B1B" strokeWidth="3" />
    <path d="M68 68L87 87" stroke="#1B1B1B" strokeWidth="3" strokeLinecap="round"/>
    <path d="M43 51H59" stroke="#767676" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M85 28V38M80 33H90M25 79V87M21 83H29" stroke="#B6B6B6" strokeWidth="1.5" strokeLinecap="round"/>
   </svg>
   <h3>No products found</h3>
   <p>Try a shorter product name or choose another brand from the local catalog.</p>
   <button type="button" className="search-empty-primary" onClick={onEdit}><ShopIcon name="search" size={20}/>Edit search</button>
   <Link href={clearHref} className="search-empty-secondary">Clear search</Link>
  </div>
  {alternatives.length>0&&<section className="search-empty-alternatives" aria-labelledby="search-alternatives-heading">
   <h3 id="search-alternatives-heading">Try another search</h3>
   <p>Available brands in the demo catalog.</p>
   <ul>{alternatives.map(brand=><li key={brand.id}>
    <button type="button" className="search-alternative" onClick={()=>onChoose(brand.query)}>
     <ShopImage name={"brand-"+brand.asset} width={60} height={60} variants={[60,120,180]} sizes="48px" className="search-alternative-image"/>
     <span className="search-alternative-copy"><strong>{brand.label}</strong><span>{brand.count} {brand.count===1?"result":"results"}</span></span>
     <ShopIcon name="chevron" size={12}/>
    </button>
   </li>)}</ul>
  </section>}
  <Link className="search-empty-browse" href={browseHref}>Back to browsing <ShopIcon name="chevron" size={10}/></Link>
 </div>;
}
