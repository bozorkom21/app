"use client";
import {useSearchParams} from "next/navigation";
import {parseOtpPurpose} from "../../shared/otp-model";
import {OtpFlow} from "./otp-flow";
export function OtpEntry(){
 const purpose=parseOtpPurpose(useSearchParams().get("purpose"));
 return <OtpFlow key={purpose} purpose={purpose}/>;
}
