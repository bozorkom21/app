import {searchCatalog} from "../search/data";
import {categoryGroups,categoryMembers,parseCategoryId,type CategoryEntry} from "../shared/category-model";

export const categoryEntries:readonly CategoryEntry[]=categoryGroups(searchCatalog);
export function getCategory(slug:unknown){
 const id=parseCategoryId(slug);
 return categoryEntries.find(c=>c.id===id);
}
export function getCategoryProducts(slug:unknown){
 return categoryMembers(searchCatalog,slug);
}
