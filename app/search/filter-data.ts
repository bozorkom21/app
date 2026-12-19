import {searchCatalog} from "./data";
import {allBrands} from "../brands/data";
import {categoryEntries} from "../categories/data";
import {CART_PRODUCT_ID,CART_SIZES} from "../shared/cart-model";
import {buildFilterOptions,type SizeEvidence} from "../shared/filter-model";

// add-cart.svg: 39 disabled; 40–45 selectable. cart.svg: explicit size 42 lines.
// These are demo variant facts, never live inventory or a size range for other products.
const confirmedSizes:SizeEvidence={
 [CART_PRODUCT_ID]:CART_SIZES.filter(size=>size!==39),
 "piero-sneakers":[42],spencer:[42],"nb-237":[42],"vans-knu":[42]
};
export const filterOptions=buildFilterOptions(searchCatalog,allBrands,categoryEntries,confirmedSizes);
