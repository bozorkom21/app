import {catalog,productTitle} from "../product/data";
import {brands} from "../home/data";

export const searchCatalog=catalog.map(product=>({...product,name:productTitle(product)}));
export const searchBrands=brands.filter(brand=>searchCatalog.some(p=>p.brandId===brand.id));
