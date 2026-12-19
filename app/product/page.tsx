import {redirect} from "next/navigation";
import {courtId} from "./data";
export default function ProductIndex(){redirect("/product/"+courtId);}
