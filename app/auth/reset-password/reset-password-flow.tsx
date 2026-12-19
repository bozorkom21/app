"use client";

import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {UiIcon} from "../icons";
import {PasswordField} from "../password-field";
import {RECOVERY_OTP_ROUTE} from "../../shared/otp-model";
import {DEMO_RESET_PASSWORD,RESET_PASSWORD_MIN,RESET_PASSWORD_MAX,resetPasswordRequirements,validateResetPassword,resetPasswordValid,type ResetPasswordErrors} from "../../shared/recovery-model";

const emptyErrors:ResetPasswordErrors={password:"",confirmation:""};
export function ResetPasswordFlow(){
 const [password,setPassword]=useState(""),[confirmation,setConfirmation]=useState("");
 const [showPassword,setShowPassword]=useState(false),[showConfirmation,setShowConfirmation]=useState(false);
 const [errors,setErrors]=useState<ResetPasswordErrors>(emptyErrors);
 const [complete,setComplete]=useState(false);
 const passwordRef=useRef<HTMLInputElement>(null),confirmationRef=useRef<HTMLInputElement>(null),resultRef=useRef<HTMLParagraphElement>(null);
 const requirements=resetPasswordRequirements(password,confirmation);
 function changePassword(value:string){
  setPassword(value);setErrors(emptyErrors);setComplete(false);
 }
 function changeConfirmation(value:string){
  setConfirmation(value);setErrors(emptyErrors);setComplete(false);
 }
 function useSample(){
  changePassword(DEMO_RESET_PASSWORD);setConfirmation("");setShowPassword(false);setShowConfirmation(false);confirmationRef.current?.focus();
 }
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const next=validateResetPassword(password,confirmation);
  setErrors(next);setComplete(false);
  if(!resetPasswordValid(next)){(next.password?passwordRef:confirmationRef).current?.focus();return;}
  setPassword("");setConfirmation("");setShowPassword(false);setShowConfirmation(false);setComplete(true);
  requestAnimationFrame(()=>resultRef.current?.focus());
 }
 return <main className="auth-screen reset-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <div className="auth-top px-4"><Link className="auth-back reset-back" href={RECOVERY_OTP_ROUTE} aria-label="Back to recovery verification"><UiIcon name="back"/></Link></div>
  <header className="auth-heading px-4"><h1>Reset your password</h1><p>Create and confirm a new sample password to complete the local recovery exercise.</p></header>
  <form className="flex flex-1 flex-col" onSubmit={submit} noValidate>
   <div className="auth-content px-4">
    <PasswordField id="reset-password" label="New password" value={password} visible={showPassword} onChange={changePassword} onToggle={()=>setShowPassword(v=>!v)} error={errors.password} describedBy="reset-requirements reset-demo-note" inputRef={passwordRef} maxLength={RESET_PASSWORD_MAX} placeholder="Enter new password"/>
    <PasswordField id="reset-confirmation" label="Confirm password" value={confirmation} visible={showConfirmation} onChange={changeConfirmation} onToggle={()=>setShowConfirmation(v=>!v)} error={errors.confirmation} describedBy="reset-requirements reset-demo-note" inputRef={confirmationRef} maxLength={RESET_PASSWORD_MAX} placeholder="Confirm new password"/>
    <section className="reset-requirements" id="reset-requirements" aria-label="Password requirements">
     <h2>Password requirements</h2>
     <p className={requirements.length?"reset-met":""}>{requirements.length?<UiIcon name="check"/>:<span className="reset-rule-dot" aria-hidden="true"/>}<span>{RESET_PASSWORD_MIN}–{RESET_PASSWORD_MAX} characters<span className="sr-only"> — {requirements.length?"met":"not met"}</span></span></p>
     <p className={requirements.match?"reset-met":""}>{requirements.match?<UiIcon name="check"/>:<span className="reset-rule-dot" aria-hidden="true"/>}<span>Passwords match<span className="sr-only"> — {requirements.match?"met":"not met"}</span></span></p>
    </section>
    <section className="reset-sample" id="reset-demo-note"><UiIcon name="lock"/><div><h2>Demo password only</h2><p>Use the sample <code>{DEMO_RESET_PASSWORD}</code> or invent a non-personal password. Never enter a real password. Nothing is sent or stored by this app.</p><button type="button" onClick={useSample}>Use sample password</button></div></section>
    <p ref={resultRef} tabIndex={-1} role="status" className={complete?"auth-notice reset-result":"reset-result"}>{complete?"Local validation complete. Both fields were cleared. No account or password was changed.":""}</p>
   </div>
   <footer className="auth-footer"><button type="submit" className="auth-button auth-primary" disabled={complete}>Reset demo password</button><Link href="/auth/sign-in" className="auth-return reset-return">Back to sign in</Link></footer>
  </form>
 </main>;
}
