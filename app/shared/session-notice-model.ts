// Explicit UI fixture, not an expired authentication session.
export const SESSION_NOTICE_ROUTE="/auth/session-expired";
export const SESSION_EXPIRED_FIXTURE={
 title:"Session expired",
 description:"This is a demonstration of how DROPS could explain an expired session.",
 note:"No real session has expired. No account has been signed out. Your demo cart and favorites remain unchanged.",
 primary:{href:"/auth/sign-in",label:"Return to sign in"},
 secondary:{href:"/home",label:"Continue as guest"}
} as const;
export type SessionNoticeAction="signin"|"guest";
export function sessionNoticeDestination(action:SessionNoticeAction){
 return action==="signin"?SESSION_EXPIRED_FIXTURE.primary.href:SESSION_EXPIRED_FIXTURE.secondary.href;
}
export function sessionNoticeSummary(cartQuantity:number,favoriteCount:number){
 const count=(value:number)=>Number.isSafeInteger(value)&&value>=0?value:0;
 return {cart:count(cartQuantity),favorites:count(favoriteCount)};
}
