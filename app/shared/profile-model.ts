// Non-personal local UI preferences only; no account or biometric operations.
export const PROFILE_ALIASES=["Demo guest","Demo shopper"] as const;
export type ProfileAlias=typeof PROFILE_ALIASES[number];
export type ProfileTheme="Light"|"Dark";
export type ProfileState={alias:ProfileAlias;theme:ProfileTheme;push:boolean;face:boolean};
export const DEFAULT_PROFILE:Readonly<ProfileState>={alias:"Demo guest",theme:"Light",push:false,face:false};
export const PREVIEW_PROFILE:Readonly<ProfileState>={...DEFAULT_PROFILE,push:true};
export function initialProfile(preview=false):ProfileState{return {...(preview?PREVIEW_PROFILE:DEFAULT_PROFILE)};}
export function setProfileAlias(state:ProfileState,alias:unknown):ProfileState{
 return PROFILE_ALIASES.includes(alias as ProfileAlias)?{...state,alias:alias as ProfileAlias}:state;
}
export function setProfileTheme(state:ProfileState,theme:unknown):ProfileState{
 return theme==="Light"||theme==="Dark"?{...state,theme}:state;
}
export function toggleProfileSetting(state:ProfileState,key:"push"|"face"):ProfileState{
 if(key!=="push"&&key!=="face")return state;
 return {...state,[key]:!state[key]};
}
export function resetProfile(preview=false):ProfileState{return initialProfile(preview);}
export const PROFILE_ACTIONS=["Order","History","Voucher","Address","Rating","Payment","Rewards","Help"] as const;
export const PROFILE_SETTINGS=["Password","Push notifications","Languages","Theme","Face ID","FAQ","Terms & Privacy Policy","My account","Logout"] as const;
export type ProfileAction=typeof PROFILE_ACTIONS[number];
export type ProfileSetting=typeof PROFILE_SETTINGS[number];
export function profileSummary(cartQuantity:number,favoriteCount:number,preview:boolean){
 const count=(n:number)=>Number.isSafeInteger(n)&&n>=0?n:0;
 return {cart:preview?0:count(cartQuantity),favorites:preview?0:count(favoriteCount)};
}
