import {notFound} from "next/navigation";
import {catalog} from "../../../product/data";
import {WishlistFlow,type Preview} from "../../wishlist-flow";
import "../../../home/home.css";
import "../../wishlist.css";
const modes={initial:"initial",collections:"drag",drag:"drag",folder:"folder"} as const;
export function generateStaticParams(){return Object.keys(modes).map(screen=>({screen}));}
export default async function WishlistPreview({params}:{params:Promise<{screen:string}>}){
 const {screen}=await params;if(!Object.hasOwn(modes,screen))notFound();
 return <WishlistFlow products={catalog} preview={modes[screen as keyof typeof modes] as Preview}/>;
}
