// Local UI exercise only. Never use these values for real authentication.
export const OTP_LENGTH=6;
export const DEMO_OTP="246810";
export const OTP_RESEND_SECONDS=30;
export const OTP_EXPIRY_SECONDS=120;
export type OtpResult="incomplete"|"incorrect"|"expired"|"valid";
export function normalizeOtp(value:string){return value.replace(/[^0-9]/g,"").slice(0,OTP_LENGTH);}
export function otpClock(elapsed:number){
 const seconds=Number.isFinite(elapsed)?Math.max(0,Math.floor(elapsed)):0;
 return {resend:Math.max(0,OTP_RESEND_SECONDS-seconds),expires:Math.max(0,OTP_EXPIRY_SECONDS-seconds)};
}
export function validateOtp(code:string,elapsed:number):OtpResult{
 if(otpClock(elapsed).expires===0)return "expired";
 if(!/^[0-9]{6}$/.test(code))return "incomplete";
 return code===DEMO_OTP?"valid":"incorrect";
}
export function canResetOtp(elapsed:number){return otpClock(elapsed).resend===0;}
export function formatOtpClock(seconds:number){const s=Math.max(0,Math.floor(seconds));return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}

// The purpose selects copy and navigation only, never grants recovery access.
export type OtpPurpose="auth"|"recovery";
export const RECOVERY_OTP_ROUTE="/auth/otp?purpose=recovery";
export function parseOtpPurpose(value:unknown):OtpPurpose{return value==="recovery"?"recovery":"auth";}
export function otpBackRoute(purpose:OtpPurpose){return purpose==="recovery"?"/auth/forgot-password":"/auth/sign-in";}

// A UI destination, not an authorization decision.
export function otpRecoveryNextRoute(purpose:OtpPurpose,result:OtpResult):string|null{
 return purpose==="recovery"&&result==="valid"?"/auth/reset-password":null;
}
