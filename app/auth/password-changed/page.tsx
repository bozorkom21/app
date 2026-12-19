import type {Metadata} from "next";
import {AuthResult} from "../auth-result";
import {PASSWORD_CHANGED_RESULT} from "../../shared/recovery-model";

export const metadata:Metadata={title:"Password validation result demo | DROPS"};
export default function PasswordChangedPage(){
 return <main className="auth-screen mx-auto flex w-full flex-col bg-white text-drops-splash"><AuthResult {...PASSWORD_CHANGED_RESULT}/></main>;
}
