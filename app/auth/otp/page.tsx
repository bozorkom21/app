import type {Metadata} from "next";
import {OtpFlow} from "./otp-flow";
import "./otp.css";
export const metadata:Metadata={title:"OTP verification demo | DROPS"};
export default function OtpPage(){return <OtpFlow/>;}
