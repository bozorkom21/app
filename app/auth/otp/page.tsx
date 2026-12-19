import type {Metadata} from "next";
import {Suspense} from "react";
import {OtpEntry} from "./otp-entry";
import "./otp.css";
export const metadata:Metadata={title:"OTP verification demo | DROPS"};
export default function OtpPage(){return <Suspense fallback={<main className="auth-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading demo verification…</main>}><OtpEntry/></Suspense>;}
