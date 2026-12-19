import {notFound} from "next/navigation";
import {catalog} from "../../../product/data";
import {CartFlow,type CartPreview} from "../../cart-flow";
import "../../../home/home.css";
import "../../cart.css";
export function generateStaticParams(){return [{screen:"initial"},{screen:"remove"}];}
export default async function CartPreviewPage({params}:{params:Promise<{screen:string}>}){
 const {screen}=await params;if(screen!=="initial"&&screen!=="remove")notFound();
 return <CartFlow products={catalog} preview={screen as CartPreview}/>;
}
