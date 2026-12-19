"use client";
import {useEffect,useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {UiIcon} from "../icons";
import {DEMO_OTP,OTP_LENGTH,OTP_EXPIRY_SECONDS,OTP_RESEND_SECONDS,normalizeOtp,otpClock,validateOtp,canResetOtp,formatOtpClock,otpBackRoute,otpRecoveryNextRoute,type OtpPurpose,type OtpResult} from "../../shared/otp-model";

const errors:Record<Exclude<OtpResult,"valid">,string>={
 incomplete:"Enter all six digits of the demo code.",
 incorrect:"That code is incorrect. Use the sample code shown above.",
 expired:"This demo code has expired. Reset it to try again."
};
export function OtpFlow({purpose="auth"}:{purpose?:OtpPurpose}){
 const recovery=purpose==="recovery";
 const backRoute=otpBackRoute(purpose);
 const [code,setCode]=useState("");
 const [clock,setClock]=useState(()=>otpClock(0));
 const [error,setError]=useState("");
 const [notice,setNotice]=useState("");
 const [verified,setVerified]=useState(false);
 const [generation,setGeneration]=useState(0);
 const started=useRef<number|null>(null);
 const input=useRef<HTMLInputElement>(null);
 const result=useRef<HTMLHeadingElement>(null);
 const elapsed=()=>started.current===null?0:(Date.now()-started.current)/1000;
 useEffect(()=>{
  if(verified)return;
  const id=window.setInterval(()=>{
   if(started.current===null)started.current=Date.now();
   setClock(otpClock((Date.now()-started.current)/1000));
  },250);
  if(started.current===null)started.current=Date.now();
  return ()=>window.clearInterval(id);
 },[generation,verified]);
 useEffect(()=>{if(verified)result.current?.focus();},[verified]);
 function verify(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setNotice("");
  const age=elapsed(),outcome=validateOtp(code,age);setClock(otpClock(age));
  if(outcome!=="valid"){setError(errors[outcome]);input.current?.focus();return;}
  setCode("");setError("");setVerified(true);
 }
 function reset(){
  if(!canResetOtp(elapsed()))return;
  started.current=Date.now();setGeneration(n=>n+1);setClock(otpClock(0));setCode("");setError("");
  setNotice("Demo code reset locally. No SMS was sent.");input.current?.focus();
 }
 return <main className="auth-screen otp-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <div className="auth-top px-4"><Link href={backRoute} className="auth-back otp-back" aria-label={recovery?"Back to forgot password":"Back to sign in"}><UiIcon name="back"/></Link></div>
  {verified?<section className="auth-complete flex flex-1 flex-col items-center justify-center px-4 text-center">
   <span className="otp-success-icon"><UiIcon name="check"/></span>
   <h1 ref={result} tabIndex={-1}>Demo code verified</h1><p>{recovery?"The local recovery-code exercise is complete.":"The local verification exercise is complete."}</p>
   <p className="auth-demo-note">{recovery?"No account was checked or recovered, and no SMS was sent. Continue to the local password exercise only.":"No SMS, phone verification, account or authenticated session was created."}</p>
   {recovery?<><Link className="auth-button auth-primary" href={otpRecoveryNextRoute(purpose,"valid")!}>Continue to reset password</Link><Link className="auth-return" href="/auth/sign-in">Return to sign in</Link></>:<><Link className="auth-button auth-primary" href="/home">Browse as guest</Link><Link className="auth-return" href="/auth/sign-in">Return to sign in</Link></>}
  </section>:<>
   <header className="auth-heading px-4"><h1>{recovery?"Verify your recovery code":"Verify your phone number"}</h1><p>{recovery?"Enter the 6-digit sample code to try local recovery verification.":"Enter the 6-digit sample code to continue the local verification demo."}</p></header>
   <form className="flex flex-1 flex-col" onSubmit={verify} noValidate>
    <div className="auth-content px-4">
     <div className="otp-demo-card" id="otp-demo-note"><strong>Demo verification code</strong><span className="otp-demo-code">{DEMO_OTP}</span><p>No SMS was sent. Do not enter a real verification code.</p></div>
     <div className="auth-field otp-field">
      <label htmlFor="otp-code">Verification code</label>
      <div className={"otp-input-wrap"+(error?" otp-invalid":"")}>
       <div className="otp-cells" aria-hidden="true">{Array.from({length:OTP_LENGTH},(_,i)=><span key={i} className={"otp-cell"+(code[i]?" otp-filled":"")}>{code[i]||"–"}</span>)}</div>
       <input ref={input} id="otp-code" name="demo-code" type="text" inputMode="numeric" autoComplete="off" spellCheck={false} value={code} maxLength={OTP_LENGTH} onChange={e=>{setCode(normalizeOtp(e.target.value));setError("");setNotice("");}} onPaste={e=>{e.preventDefault();setCode(normalizeOtp(e.clipboardData.getData("text")));setError("");setNotice("");}} aria-describedby={"otp-demo-note otp-expiry"+(error?" otp-error":"")} aria-invalid={!!error} required/>
      </div>
      {error&&<p className="auth-error" id="otp-error" role="alert"><UiIcon name="error"/>{error}</p>}
     </div>
     <p className="otp-expiry" id="otp-expiry">{clock.expires===0?"Demo code expired.":"Demo code expires in "+formatOtpClock(clock.expires)}</p>
     <div className="otp-resend"><span>Need another code?</span><button type="button" disabled={clock.resend>0} onClick={reset}>{clock.resend>0?"Reset in "+formatOtpClock(clock.resend):"Reset demo code"}</button></div>
     <p className="auth-notice otp-status" role="status">{notice}</p>
     <p className="auth-demo-note">The sample code is fixed. Reset starts a new local timer only. Resend cooldown: {OTP_RESEND_SECONDS}s; demo validity: {OTP_EXPIRY_SECONDS}s.</p>
    </div>
    <footer className="auth-footer"><button type="submit" className="auth-button auth-primary" disabled={code.length!==OTP_LENGTH||clock.expires===0}>Verify code</button><Link href={backRoute} className="auth-return">{recovery?"Back to forgot password":"Return to sign in"}</Link></footer>
   </form>
  </>}
 </main>;
}
