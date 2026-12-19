"use client";

import {useRef,useState,type FormEvent} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {countries,defaultCountry,type Country} from "../countries";
import {CountrySelector} from "../country-selector";
import {UiIcon} from "../icons";
import {RECOVERY_OTP_ROUTE,OTP_LENGTH} from "../../shared/otp-model";
import {RECOVERY_SAMPLE_MASK,initialRecoverySelection,chooseRecoveryCountry,selectRecoverySample,validateRecoverySelection} from "../../shared/recovery-model";

const countryIds=countries.map(c=>c.id);
export function ForgotPasswordFlow(){
 const router=useRouter();
 const [selection,setSelection]=useState(()=>initialRecoverySelection(defaultCountry.id));
 const [candidate,setCandidate]=useState<Country|null>(null);
 const [sheet,setSheet]=useState(false);
 const [error,setError]=useState("");
 const [leaving,setLeaving]=useState(false);
 const country=countries.find(c=>c.id===selection.countryId)??defaultCountry;
 const trigger=useRef<HTMLButtonElement>(null),sample=useRef<HTMLInputElement>(null);
 function closeCountry(){setSheet(false);}
 function confirmCountry(){
  if(!candidate)return;
  setSelection(old=>chooseRecoveryCountry(old,candidate.id,countryIds));
  setError("");closeCountry();
 }
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const issue=validateRecoverySelection(selection,countryIds);
  if(issue){setError(issue);sample.current?.focus();return;}
  if(leaving)return;
  setLeaving(true);
  router.push(RECOVERY_OTP_ROUTE);
 }
 return <main className="auth-screen forgot-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <div className="auth-top px-4"><Link href="/auth/sign-in" className="auth-back forgot-back" aria-label="Back to sign in"><UiIcon name="back"/></Link></div>
  <header className="auth-heading px-4"><h1>Forgot password?</h1><p>Choose a sample phone number to try the password recovery flow.</p></header>
  <form className="flex flex-1 flex-col" onSubmit={submit} noValidate>
   <div className="auth-content px-4">
    <fieldset className="auth-field forgot-contact">
     <legend>Recovery phone</legend>
     <div className="auth-input auth-phone forgot-phone">
      <button ref={trigger} type="button" className="auth-country-trigger" aria-label={"Select country code, "+country.name+" +"+country.code} aria-haspopup="dialog" aria-expanded={sheet} onClick={()=>{setCandidate(country);setSheet(true);}}>
       <span className="auth-flag" aria-hidden="true">{country.flag}</span><span>+{country.code}</span><UiIcon name="chevron"/>
      </button>
      <span className="forgot-mask" aria-label="Masked sample phone number">{RECOVERY_SAMPLE_MASK}</span>
     </div>
     <label className="forgot-confirm"><input ref={sample} type="checkbox" checked={selection.sampleSelected} onChange={e=>{setSelection(old=>selectRecoverySample(old,e.target.checked));setError("");}} aria-invalid={!!error} aria-describedby={"forgot-demo-note"+(error?" forgot-error":"")}/><span>Use this sample contact</span></label>
     {error&&<p id="forgot-error" className="auth-error" role="alert"><UiIcon name="error"/>{error}</p>}
    </fieldset>
    <section className="forgot-info" id="forgot-demo-note"><UiIcon name="lock"/><div><h2>Demo recovery only</h2><p>Continue to the existing {OTP_LENGTH}-digit sample code. No SMS will be sent, no account will be checked, and no password will be changed.</p></div></section>
    <p className="auth-demo-note">The contact is masked and cannot be edited. Only the country code and sample selection exist in this page&apos;s memory.</p>
   </div>
   <footer className="auth-footer">
    <button type="submit" className="auth-button auth-primary" disabled={!selection.sampleSelected||leaving}>{leaving?"Opening demo…":"Continue"}</button>
    <Link href="/auth/sign-in" className="auth-return forgot-return">Back to sign in</Link>
   </footer>
  </form>
  <CountrySelector recovery open={sheet} candidate={candidate} triggerRef={trigger} onCandidate={setCandidate} onConfirm={confirmCountry} onDismiss={closeCountry}/>
 </main>;
}
