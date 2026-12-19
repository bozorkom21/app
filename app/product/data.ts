import {products,type Product} from "../home/data";
import {sections} from "../explore/data";
import {storeProducts} from "../store/data";

import {CART_PRODUCT_ID} from "../shared/cart-model";

export const courtId=CART_PRODUCT_ID;
export const courtTitle="Adidas Lifestyle Courtblock Shoes Men";
export const sampleDescription="Lorem ipsum dolor sit amet consectetur. Cursus odio et sed tellus mattis cras vel. Elit est ullamcorper ultricies amet blandit. Facilisi tortor sapien tortor nulla sit dolor risus. Varius scelerisque dolor egestas eget enim blandit ipsum ut. At vitae tincidunt laoreet magna vestibulum praesent. In eget morbi commodo sed nulla sed etiam maecenas sagittis. Id donec vitae euismod eget nunc praesent fermentum enim. Ornare consequat proin sollicitudin molestie a adipiscing nulla.";
const nb237:Product={id:"nb-237",brandId:"new-balance",brand:"New balance",name:"New Balance 237 Men’s",price:"$126,00",asset:0,assetGroup:"product"};
const all=[...products,...sections.flatMap(s=>s.items),...storeProducts,nb237];
export const catalog:readonly Product[]=[...new Map(all.map(p=>[p.id,p])).values()];
export const recommendedIds=["nike-mens","piero-sneakers","vans-knu","nb-237"] as const;
export function getProduct(id:string){return catalog.find(p=>p.id===id);}
export function productTitle(p:Product){return p.id===courtId?courtTitle:p.name;}
