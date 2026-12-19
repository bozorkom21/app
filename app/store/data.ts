import type { Product } from "../home/data";
import { sections as exploreSections } from "../explore/data";

const make=(id:string,name:string,price:string,asset:number):Product=>({id,brandId:"adidas",brand:"Adidas",name,price,asset,assetGroup:"store"});
const court=exploreSections[2].items[0];
export const storeSections=[
  {id:"store-new",title:"New Arrival",items:[make("adidas-run60s","Adidas Lifestyle Run 60s","$124,00",1),make("adidas-stadt","Adidas Lifestyle Stadt","$169,00",2)]},
  {id:"store-flash",title:"Flash sale",time:"01 : 32 : 40",items:[make("adidas-duramo","Adidas Running Duramo","$149,00",3),make("adidas-tennis","Adidas Tennis & Lifestyle…","$169,00",4)]},
  {id:"store-recommended",title:"Recommendations",items:[court,make("adidas-grand","Adidas Lifestyle Grand C…","$169,00",6)]},
] as const;
export const storeProducts=storeSections.flatMap(s=>s.items);
export const categories=[
  {id:"kids",name:"Kids",count:120,asset:1},
  {id:"running",name:"Running",count:89,asset:2},
  {id:"men",name:"Men Footwear",count:57,asset:3},
  {id:"women",name:"Women Footwear",count:99,asset:4},
] as const;
