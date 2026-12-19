import type {Metadata} from "next";
import {Suspense} from "react";
import {SOCIAL_PROVIDERS,parseSocialProvider} from "../../../shared/social-login-model";
import {SocialEntry} from "../social-entry";
import "../social.css";

export const metadata:Metadata={title:"Social login demo | DROPS"};
export function generateStaticParams(){return SOCIAL_PROVIDERS.map(provider=>({provider}));}
export default async function SocialLoginPage({params}:{params:Promise<{provider:string}>}){
 const {provider}=await params;
 return <Suspense fallback={<main className="auth-screen mx-auto flex w-full flex-col bg-white px-4 text-drops-splash" role="status">Loading social login demo…</main>}><SocialEntry provider={parseSocialProvider(provider)}/></Suspense>;
}
