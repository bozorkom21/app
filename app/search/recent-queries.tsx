import {ShopIcon} from "../home/components/shop-icons";

export function RecentQueries({history,onChoose,onRemove,onClear}:{history:readonly string[];onChoose:(query:string)=>void;onRemove:(query:string)=>void;onClear:()=>void}){
 return <section className="search-section" aria-labelledby="recent-heading">
  <div className="search-section-header"><h2 id="recent-heading">Recent searches</h2>{history.length>0&&<button type="button" className="search-text-action" onClick={onClear}>Clear all</button>}</div>
  {history.length?<ul className="search-recent-list">{history.map(query=><li key={query}>
   <button type="button" className="search-recent-query" onClick={()=>onChoose(query)}><ShopIcon name="search" size={16}/><span>{query}</span></button>
   <button type="button" className="search-remove" aria-label={"Remove search "+query} onClick={()=>onRemove(query)}>×</button>
  </li>)}</ul>:<p className="search-note">No recent searches yet.</p>}
 </section>;
}
