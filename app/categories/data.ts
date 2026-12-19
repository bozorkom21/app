import {searchCatalog} from "../search/data";
import {catalogMatches} from "../shared/search-model";
import {categoryGroups,categorySearchEquivalent,type CategoryEntry} from "../shared/category-model";

export const categoryEntries:readonly CategoryEntry[]=categoryGroups(searchCatalog).map(group=>({
 ...group,searchEquivalent:categorySearchEquivalent(group,catalogMatches(searchCatalog,group.query))
}));
