// Local demo only. No phone number, account lookup, recovery token or SMS.
export const RECOVERY_SAMPLE_MASK="••• ••• ••••";
export type RecoverySelection={countryId:string;sampleSelected:boolean};
export function initialRecoverySelection(countryId:string):RecoverySelection{
 return {countryId,sampleSelected:false};
}
export function chooseRecoveryCountry(state:RecoverySelection,countryId:string,allowedCountryIds:readonly string[]):RecoverySelection{
 if(!allowedCountryIds.includes(countryId)||countryId===state.countryId)return state;
 return {countryId,sampleSelected:false};
}
export function selectRecoverySample(state:RecoverySelection,selected:boolean):RecoverySelection{
 return {...state,sampleSelected:selected};
}
export function validateRecoverySelection(state:RecoverySelection,allowedCountryIds:readonly string[]):string|null{
 if(!allowedCountryIds.includes(state.countryId))return "Choose an available country code.";
 if(state.sampleSelected!==true)return "Confirm that you are using the sample contact.";
 return null;
}

// Shared sample password rules; no persistence, token, account or backend.
export const RESET_PASSWORD_MIN=8;
export const RESET_PASSWORD_MAX=128;
export const DEMO_RESET_PASSWORD="DropsDemo27";
export const RESET_PASSWORD_ROUTE="/auth/reset-password";
export type ResetPasswordErrors={password:string;confirmation:string};
export function resetPasswordRequirements(password:string,confirmation:string){
 return {length:password.length>=RESET_PASSWORD_MIN&&password.length<=RESET_PASSWORD_MAX,match:confirmation.length>0&&password===confirmation};
}
export function validateResetPassword(password:string,confirmation:string):ResetPasswordErrors{
 const passwordError=password.length<RESET_PASSWORD_MIN?"Password must be at least "+RESET_PASSWORD_MIN+" characters":password.length>RESET_PASSWORD_MAX?"Password must be at most "+RESET_PASSWORD_MAX+" characters":"";
 const confirmationError=confirmation.length===0?"Confirm your demo password":confirmation.length>RESET_PASSWORD_MAX?"Confirmation must be at most "+RESET_PASSWORD_MAX+" characters":password!==confirmation?"Passwords do not match":"";
 return {password:passwordError,confirmation:confirmationError};
}
export function resetPasswordValid(errors:ResetPasswordErrors){return !errors.password&&!errors.confirmation;}

// Local result destination and static fixture copy. No proof of identity or account state.
export const PASSWORD_CHANGED_ROUTE="/auth/password-changed";
export const PASSWORD_CHANGED_RESULT={
 title:"Demo password validated",
 description:"The local password recovery exercise is complete.",
 note:"Demo only. No real password was changed, no account was recovered, and no authenticated session was created. Direct access to this preview does not verify a password.",
 primary:{href:"/auth/sign-in",label:"Return to sign in"}
} as const;
export function resetPasswordResultRoute(errors:ResetPasswordErrors):string|null{
 return resetPasswordValid(errors)?PASSWORD_CHANGED_ROUTE:null;
}
