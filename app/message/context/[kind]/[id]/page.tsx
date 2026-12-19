import {notFound} from "next/navigation";
import {catalog,getProduct,productTitle} from "../../../../product/data";
import {MessageContext} from "../../../message-context";
import "../../../../home/home.css";
import "../../../message.css";
export const metadata={title:"Message demo | DROPS"};
export function generateStaticParams(){return [{kind:"store",id:"adidas"},...catalog.map(p=>({kind:"product",id:p.id}))];}
export default async function ContextPage({params}:{params:Promise<{kind:string;id:string}>}){
 const {kind,id}=await params;
 if(kind==="store"&&id==="adidas")return <MessageContext title="Adidas Official Store"/>;
 if(kind!=="product")notFound();
 const product=getProduct(id);if(!product)notFound();
 return <MessageContext product={product} title={productTitle(product)}/>;
}
