export const brands = [
  {id:"adidas",label:"Adidas",asset:0},
  {id:"nike",label:"Nike",asset:1},
  {id:"new-balance",label:"New Balance",asset:2},
  {id:"converse",label:"Convers",asset:3},
  {id:"vans",label:"Vans",asset:4},
  {id:"piero",label:"Piero",asset:5},
] as const;

export type Product = { id:string;brandId:string;brand:string;name:string;price:string;asset:number;initialFavorite?:boolean;assetGroup?:"home"|"explore"|"store"|"product" };
export const products: readonly Product[] = [
  {id:"spencer",brandId:"piero",brand:"Piero",name:"Spencer Men’s Sneakers",price:"$149,00",asset:0},
  {id:"nb-370",brandId:"new-balance",brand:"New balance",name:"New Balance 370 Grey",price:"$169,00",asset:1,initialFavorite:true},
  {id:"vans-knu",brandId:"vans",brand:"Vans",name:"Vans Knu Skool",price:"$129,00",asset:2},
  {id:"piero-sneakers",brandId:"piero",brand:"Piero",name:"Piero Sneakers Shoes",price:"$99,00",asset:3},
];
