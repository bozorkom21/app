// DROPS UI demonstration only. No OAuth, provider account, identity or session.
export const SOCIAL_PROVIDERS=["google","facebook","apple"] as const;
export type SocialProvider=typeof SOCIAL_PROVIDERS[number];
export type SocialMode="signin"|"signup";
export const SOCIAL_PROVIDER_NAMES:Readonly<Record<SocialProvider,string>>={google:"Google",facebook:"Facebook",apple:"Apple"};
export function parseSocialProvider(value:unknown):SocialProvider|null{
 return typeof value==="string"&&SOCIAL_PROVIDERS.includes(value as SocialProvider)?value as SocialProvider:null;
}
export function parseSocialMode(value:unknown):SocialMode{return value==="signup"?"signup":"signin";}
export function socialReturnRoute(mode:SocialMode){return mode==="signup"?"/auth":"/auth/sign-in";}
export function socialProviderRoute(provider:unknown,mode:SocialMode):string|null{
 const id=parseSocialProvider(provider);
 return id?"/auth/social/"+id+"?mode="+parseSocialMode(mode):null;
}
export type SocialDemoState="consent"|"unsupported"|"result";
export function initialSocialState(provider:SocialProvider|null):SocialDemoState{return provider?"consent":"unsupported";}
export function continueSocialDemo(provider:SocialProvider|null,state:SocialDemoState):SocialDemoState{
 return provider&&parseSocialProvider(provider)&&state==="consent"?"result":state;
}
export function socialDemoResult(mode:SocialMode){
 return {title:"Social login demo complete",description:"You have completed the local DROPS interface exercise.",note:"No provider was contacted. No permissions were granted, no account was created or linked, and no authenticated session exists.",primary:{href:socialReturnRoute(mode),label:mode==="signup"?"Return to sign up":"Return to sign in"},secondary:{href:"/home",label:"Browse as guest"}} as const;
}
