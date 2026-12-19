import type {Product} from "../home/data";
import type {CartLine} from "../shared/cart-model";
import {ShopImage} from "../home/components/shop-image";
const thumb:Partial<Record<CartLine["productId"],number>>={"piero-sneakers":0,spencer:1,"nb-237":2,"vans-knu":3};
export function CartPhoto({line,product,large=false}:{line:CartLine;product:Product;large?:boolean}){
 const index=thumb[line.productId];
 if(large&&line.productId==="nb-237")return <ShopImage group="cart" name="delete-nb" width={270} height={140} variants={[270,540,810]} sizes="270px" alt={product.name} className="cart-delete-photo"/>;
 if(index!==undefined)return <ShopImage group="cart" name={"thumb-"+index} width={100} height={100} variants={[100,200,300]} sizes={large?"100px":"100px"} alt={product.name} className={large?"cart-delete-photo":"cart-thumb"}/>;
 return <ShopImage group={product.assetGroup} name={"product-"+product.asset} width={172} height={164} variants={[172,344,516]} sizes={large?"172px":"100px"} alt={product.name} className={large?"cart-delete-photo":"cart-thumb"}/>;
}
