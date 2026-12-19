import type {Metadata} from "next";
import {SessionNotice} from "./session-notice";
import "./session-notice.css";

export const metadata:Metadata={title:"Session expired demo | DROPS"};
export default function SessionExpiredPage(){return <SessionNotice/>;}
