import {exploreBrands} from "../explore/data";
import {searchCatalog} from "../search/data";
import {brandEntries} from "../shared/brand-model";

export const allBrands=brandEntries(exploreBrands,searchCatalog);
