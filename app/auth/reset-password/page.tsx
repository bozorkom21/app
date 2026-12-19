import type {Metadata} from "next";
import {ResetPasswordFlow} from "./reset-password-flow";
import "./reset-password.css";
export const metadata:Metadata={title:"Reset password demo | DROPS"};
export default function ResetPasswordPage(){return <ResetPasswordFlow/>;}
