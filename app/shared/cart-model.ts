// Demo UI constraints from design/add-cart.svg, not live stock.
export const CART_PRODUCT_ID="adidas-courtbl";
export const CART_UNIT_CENTS=14900;
export const DEMO_QUANTITY_LIMIT=5;
export const CART_COLORS=["Black","White","Green"] as const;
export const CART_SIZES=[39,40,41,42,43,44,45] as const;
export type CartColor=typeof CART_COLORS[number];
export type CartSize=typeof CART_SIZES[number];
export type CartLine={productId:typeof CART_PRODUCT_ID;color:CartColor;size:CartSize;quantity:number};
export type CartState=readonly CartLine[];
export const CART_STORAGE_KEY="drops-demo-cart-v1";
function valid(line:unknown):line is CartLine{
 if(!line||typeof line!=="object")return false;
 const v=line as Record<string,unknown>;
 return v.productId===CART_PRODUCT_ID&&CART_COLORS.includes(v.color as CartColor)&&CART_SIZES.includes(v.size as CartSize)&&v.size!==39&&typeof v.quantity==="number"&&Number.isInteger(v.quantity)&&v.quantity>0;
}
export function cartQuantity(cart:CartState){return cart.reduce((sum,line)=>sum+line.quantity,0);}
export function remainingQuantity(cart:CartState){return Math.max(0,DEMO_QUANTITY_LIMIT-cartQuantity(cart));}
export function cartTotalCents(cart:CartState){return cartQuantity(cart)*CART_UNIT_CENTS;}
export function addCartLine(cart:CartState,line:CartLine):CartState|null{
 if(!valid(line)||line.quantity>remainingQuantity(cart))return null;
 const index=cart.findIndex(v=>v.productId===line.productId&&v.color===line.color&&v.size===line.size);
 if(index<0)return [...cart,{productId:line.productId,color:line.color,size:line.size,quantity:line.quantity}];
 return cart.map((v,i)=>i===index?{...v,quantity:v.quantity+line.quantity}:v);
}
export function parseCart(raw:string):CartState{
 try{
  const value:unknown=JSON.parse(raw);if(!Array.isArray(value))return [];
  let cart:CartState=[];
  for(const line of value){if(valid(line)){const next=addCartLine(cart,line);if(next)cart=next;}}
  return cart;
 }catch{return [];}
}
export function formatCartTotal(quantity:number){const cents=quantity*CART_UNIT_CENTS;return "$"+(cents/100).toFixed(cents%100===0?0:2);}
