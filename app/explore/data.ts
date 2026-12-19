import { brands, products, type Product } from "../home/data";

export const exploreBrands = [
  ...brands.map(brand=>({...brand,assetGroup:"home" as const})),
  {id:"aerostreet",label:"Aerostreet",asset:6,assetGroup:"explore" as const},
  {id:"ventela",label:"Ventela",asset:7,assetGroup:"explore" as const},
  {id:"compass",label:"Compass",asset:8,assetGroup:"explore" as const},
  {id:"geoff-max",label:"Geoff Max",asset:9,assetGroup:"explore" as const},
];
const nike:Product={id:"nike-mens",brandId:"nike",brand:"Nike",name:"NIKE Men’s Sneakers",price:"$89,00",asset:4,assetGroup:"explore"};
const adidas:Product={id:"adidas-courtbl",brandId:"adidas",brand:"Adidas",name:"Adidas Lifestyle Courtbl…",price:"$149,00",asset:5,assetGroup:"explore"};
const [spencer,nb,vans]=products;
export const sections = [
  {id:"new-arrival",title:"New Arrival",items:[spencer,nb,vans]},
  {id:"flash-sale",title:"Flash sale",time:"01 : 32 : 40",items:[nike,vans,vans]},
  {id:"recommendations",title:"Recommendations",items:[adidas,nb,vans]},
] as const;
