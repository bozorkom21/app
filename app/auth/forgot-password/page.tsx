import type {Metadata} from "next";
import {ForgotPasswordFlow} from "./forgot-password-flow";
import "./forgot-password.css";
export const metadata:Metadata={title:"Forgot password demo | DROPS"};
export default function ForgotPasswordPage(){return <ForgotPasswordFlow/>;}
