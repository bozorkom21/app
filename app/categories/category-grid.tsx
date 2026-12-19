import {CategoryCard} from "./category-card";
import type {CategoryEntry} from "../shared/category-model";
import type {SearchOrigin} from "../shared/search-model";

export function CategoryGrid({categories,origin,directoryQuery=""}:{categories:readonly CategoryEntry[];origin:SearchOrigin;directoryQuery?:string}){
 return <div className="category-grid">{categories.map(category=><CategoryCard key={category.id} category={category} origin={origin} directoryQuery={directoryQuery}/>)}</div>;
}
