import {BrandCard} from "./brand-card";
import {groupBrands,type BrandEntry} from "../shared/brand-model";
import type {SearchOrigin} from "../shared/search-model";

export function BrandGrid({brands,origin,directoryQuery}:{brands:readonly BrandEntry[];origin:SearchOrigin;directoryQuery:string}){
 return <div className="brand-sections">{groupBrands(brands).map(group=><section key={group.letter} aria-label={"Brands starting with "+group.letter}>
  <h3 className="brand-letter">{group.letter}</h3>
  <div className="brand-grid">{group.brands.map(brand=><BrandCard key={brand.id} brand={brand} origin={origin} directoryQuery={directoryQuery}/>)}</div>
 </section>)}</div>;
}
