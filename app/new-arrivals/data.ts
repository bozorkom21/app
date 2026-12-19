import {products} from "../home/data";
import {sections} from "../explore/data";
import {storeSections} from "../store/data";
import {searchCatalog} from "../search/data";
import {newArrivalEntries,type ArrivalCollection} from "../shared/new-arrivals-model";

// Existing reconstructed source sections, not a generated recency ranking.
// design/home.svg: four cards under New Arrival.
// design/explore.svg and design/store.svg: only their explicit New Arrival sections.
const collections:ArrivalCollection[]=[
 {source:"home",title:"New Arrival",items:products},
 ...sections.filter(s=>s.id==="new-arrival").map(s=>({source:"explore" as const,title:s.title,items:s.items})),
 ...storeSections.filter(s=>s.id==="store-new").map(s=>({source:"store" as const,title:s.title,items:s.items}))
];
export const arrivalEntries=newArrivalEntries(searchCatalog,collections);
export const arrivalProducts=arrivalEntries.map(entry=>entry.product);
