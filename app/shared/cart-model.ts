// Demo-only constraints and prices from design/add-cart.svg and design/cart.svg.
export const CART_PRODUCT_ID="adidas-courtbl";
export const CART_UNIT_CENTS=14900;
export const DEMO_QUANTITY_LIMIT=5;
export const CART_COLORS=["Black","White","Green"] as const;
export const CART_SIZES=[39,40,41,42,43,44,45] as const;
export type CartColor=typeof CART_COLORS[number];
export type CartSize=typeof CART_SIZES[number];
export const cartPrices={ "adidas-courtbl":14900,"piero-sneakers":9900,spencer:14900,"nb-237":12600,"vans-knu":12900 } as const;
export type CartProductId=keyof typeof cartPrices;
export type CartLine={productId:CartProductId;color:CartColor|"Greys"|"Brown"|"Army";size:CartSize;quantity:number;selected?:boolean};
export type CartState=readonly CartLine[];
export const CART_STORAGE_KEY="drops-demo-cart-v1";
export function lineKey(line:CartLine){return line.productId+":"+line.color+":"+line.size;}
export function isSelected(line:CartLine){return line.selected!==false;}
function valid(line:unknown):line is CartLine{
 if(!line||typeof line!=="object")return false;
 const v=line as Record<string,unknown>;
 if(typeof v.productId!=="string"||!Object.hasOwn(cartPrices,v.productId)||typeof v.quantity!=="number"||!Number.isInteger(v.quantity)||v.quantity<1||v.quantity>DEMO_QUANTITY_LIMIT)return false;
 if(v.selected!==undefined&&typeof v.selected!=="boolean")return false;
 if(v.productId===CART_PRODUCT_ID)return CART_COLORS.includes(v.color as CartColor)&&CART_SIZES.includes(v.size as CartSize)&&v.size!==39;
 return v.size===42&&v.color===({"piero-sneakers":"Greys",spencer:"Brown","nb-237":"Brown","vans-knu":"Army"} as Record<string,string>)[v.productId];
}
export function cartQuantity(cart:CartState){return cart.reduce((sum,line)=>sum+line.quantity,0);}
export function remainingQuantity(cart:CartState,productId:CartProductId=CART_PRODUCT_ID){return Math.max(0,DEMO_QUANTITY_LIMIT-cartQuantity(cart.filter(l=>l.productId===productId)));}
export function lineTotalCents(line:CartLine){return cartPrices[line.productId]*line.quantity;}
export function cartTotalCents(cart:CartState){return cart.reduce((sum,l)=>sum+lineTotalCents(l),0);}
export function selectedTotalCents(cart:CartState){return cartTotalCents(cart.filter(isSelected));}
export function addCartLine(cart:CartState,line:CartLine):CartState|null{
 if(!valid(line)||line.quantity>remainingQuantity(cart,line.productId))return null;
 const key=lineKey(line),index=cart.findIndex(l=>lineKey(l)===key);
 if(index<0)return [...cart,{productId:line.productId,color:line.color,size:line.size,quantity:line.quantity,selected:isSelected(line)}];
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
export function setCartQuantity(cart:CartState,key:string,quantity:number):CartState|null{
 const line=cart.find(l=>lineKey(l)===key);
 if(!line||!Number.isInteger(quantity)||quantity<1||quantity>line.quantity+remainingQuantity(cart,line.productId))return null;
 return cart.map(l=>lineKey(l)===key?{...l,quantity}:l);
}
export function setCartSelected(cart:CartState,key:string,selected:boolean):CartState{
 return cart.map(l=>lineKey(l)===key?{...l,selected}:l);
}
export function selectAllCart(cart:CartState,selected:boolean):CartState{return cart.map(l=>({...l,selected}));}
export function removeCartLine(cart:CartState,key:string):CartState{return cart.filter(l=>lineKey(l)!==key);}
export function formatMoney(cents:number){return "$"+(cents/100).toFixed(2).replace(".",",");}
export function formatCartTotal(quantity:number){const cents=quantity*CART_UNIT_CENTS;return "$"+(cents/100).toFixed(cents%100===0?0:2);}

/** Step 11: mock fixed fees from checkout.svg; never a quote or payment. */
export const CHECKOUT_PAYMENT_METHODS=["QRIS","Gopay","Dana"] as const;
export type CheckoutPayment=typeof CHECKOUT_PAYMENT_METHODS[number];
export type CheckoutOptions={protection:boolean;voucher:boolean};
export const CHECKOUT_FEES={shipping:1000,tax:500,protectionPerUnit:100,service:100,voucher:1500} as const;
export function checkoutLines(cart:CartState):CartState{return cart.filter(isSelected);}
export function checkoutTotals(cart:CartState,options:CheckoutOptions){
 const lines=checkoutLines(cart),quantity=cartQuantity(lines),subtotal=cartTotalCents(lines);
 const shipping=quantity?CHECKOUT_FEES.shipping:0,tax=quantity?CHECKOUT_FEES.tax:0,service=quantity?CHECKOUT_FEES.service:0;
 const protection=options.protection?quantity*CHECKOUT_FEES.protectionPerUnit:0;
 const beforeDiscount=subtotal+shipping+tax+service+protection;
 const discount=quantity&&options.voucher?Math.min(CHECKOUT_FEES.voucher,beforeDiscount):0;
 return {quantity,subtotal,shipping,tax,protection,service,discount,total:beforeDiscount-discount};
}
export function validateCheckout(cart:CartState,payment:unknown,acknowledged:boolean):string|null{
 if(!checkoutLines(cart).length)return "Select at least one product in your cart.";
 if(!CHECKOUT_PAYMENT_METHODS.includes(payment as CheckoutPayment))return "Choose a sample payment method.";
 if(!acknowledged)return "Confirm that this is a demo with no order or payment.";
 return null;
}
export const CHECKOUT_PREVIEW:CartState=[{productId:"piero-sneakers",color:"Greys",size:42,quantity:2,selected:true}];
