"use client";

import {useEffect,useRef,useState} from "react";
import Link from "next/link";
import {AppleIcon,FacebookIcon,GoogleIcon,UiIcon} from "../icons";
import {AuthResult} from "../auth-result";
import {SOCIAL_PROVIDER_NAMES,initialSocialState,continueSocialDemo,socialDemoResult,socialReturnRoute,type SocialMode,type SocialProvider} from "../../shared/social-login-model";

const providerIcons={google:GoogleIcon,facebook:FacebookIcon,apple:AppleIcon};
export function ProviderConsent({provider,mode}:{provider:SocialProvider|null;mode:SocialMode}){
 const [state,setState]=useState(()=>initialSocialState(provider));
 const resultHeading=useRef<HTMLHeadingElement>(null);
 const returnRoute=socialReturnRoute(mode);
 const returnLabel=mode==="signup"?"Return to sign up":"Return to sign in";
 useEffect(()=>{if(state==="result")resultHeading.current?.focus();},[state]);
 const ProviderIcon=provider?providerIcons[provider]:null;
 return <main className="auth-screen social-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  {state==="result"?<AuthResult {...socialDemoResult(mode)} headingRef={resultHeading}/>:<>
   <div className="auth-top px-4"><Link href={returnRoute} className="auth-back social-back" aria-label={returnLabel}><UiIcon name="back"/></Link></div>
   {provider&&ProviderIcon&&state==="consent"?<>
    <header className="auth-heading px-4"><h1>Continue with {SOCIAL_PROVIDER_NAMES[provider]}</h1><p>Try the {mode==="signup"?"sign-up":"sign-in"} interface in DROPS demo mode.</p></header>
    <div className="auth-content px-4">
     <section className="social-provider-card" aria-label="Selected provider">
      <span className="social-provider-icon"><ProviderIcon/></span>
      <div><h2>{SOCIAL_PROVIDER_NAMES[provider]}</h2><p>Selected provider · Not connected</p></div>
     </section>
     <section className="social-demo-info"><UiIcon name="lock"/><div><h2>Local demonstration only</h2><p>This is a DROPS preview, not a provider sign-in or permission page. Continuing does not contact the provider.</p></div></section>
     <div className="social-details"><h2>What happens next?</h2><p><UiIcon name="check"/>Show a local demo result.</p><p><UiIcon name="check"/>No email, password or profile data requested.</p><p><UiIcon name="check"/>No account, permissions or session created.</p></div>
    </div>
    <footer className="auth-footer social-footer"><button type="button" className="auth-button auth-primary" onClick={()=>setState(s=>continueSocialDemo(provider,s))}>Continue demo</button><Link href={returnRoute} className="auth-return social-return">Cancel</Link></footer>
   </>:<>
    <header className="auth-heading px-4"><h1>Unsupported provider</h1><p>This demo supports only Google, Facebook and Apple.</p></header>
    <div className="auth-content px-4"><section className="social-demo-info social-unsupported" role="status"><UiIcon name="error"/><div><h2>Provider not available</h2><p>No provider was contacted. Return to the DROPS authentication screen to select a supported option.</p></div></section></div>
    <footer className="auth-footer social-footer"><Link className="auth-button auth-primary" href={returnRoute}>{returnLabel}</Link></footer>
   </>}
  </>}
 </main>;
}
