"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {useRouter} from "next/navigation";
import { countries, defaultCountry, phoneError, type Country } from "./countries";
import { AppleIcon, FacebookIcon, GoogleIcon, UiIcon } from "./icons";

export const authPreviews = ["signup", "country", "country-selected", "phone-error", "password-error", "complete"] as const;
export type AuthPreview = (typeof authPreviews)[number];
type Initial = AuthPreview | "signin";
type Stage = "details" | "password" | "complete";

function ErrorText({ id, children }: { id: string; children: string }) {
  return <p id={id} className="auth-error" role="alert"><UiIcon name="error" />{children}</p>;
}

function SocialButtons({ signin, onUnavailable }: { signin: boolean; onUnavailable: (provider: string) => void }) {
  const providers = [{ name: "Google", Icon: GoogleIcon }, { name: "Facebook", Icon: FacebookIcon }, { name: "Apple", Icon: AppleIcon }];
  return <><div className="auth-divider"><span>OR</span></div><div className="flex flex-col gap-2">{providers.map(({ name, Icon }) =>
    <button key={name} type="button" className="auth-button auth-social" onClick={() => onUnavailable(name)}><Icon />{signin ? "Sign in" : "Sign up"} with {name}</button>
  )}</div></>;
}

export function AuthFlow({ initial = "signup", enableOtp=false }: { initial?: Initial; enableOtp?:boolean }) {
  const router=useRouter();
  const signin = initial === "signin";
  const [stage, setStage] = useState<Stage>(initial === "complete" ? "complete" : initial === "password-error" ? "password" : "details");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState(initial === "phone-error" ? "831 8238 72388" : "");
  const [country, setCountry] = useState<Country>(defaultCountry);
  const [candidate, setCandidate] = useState<Country | null>(initial === "country-selected" ? countries[1] : null);
  const [sheet, setSheet] = useState(initial === "country" || initial === "country-selected");
  const phoneOnly = initial === "country" || initial === "country-selected" || initial === "phone-error";
  const [password, setPassword] = useState(initial === "password-error" ? "kusine" : "");
  const [showPassword, setShowPassword] = useState(initial === "password-error");
  const [error, setError] = useState(initial === "phone-error" ? "The number you entered is too long" : initial === "password-error" ? "Password must be at least 8 characters" : "");
  const [notice, setNotice] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const countryTrigger = useRef<HTMLButtonElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const hasOpened = useRef(false);
  const showName = !signin && !phoneOnly && !sheet;
  const formValid = phone.trim().length > 0 && (!showName || name.trim().length > 0);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (sheet && !el.open) {
      el.showModal();
      hasOpened.current = true;
    } else if (!sheet && el.open) {
      el.close();
    }
  }, [sheet]);

  function closeCountry() {
    setSheet(false);
    if (hasOpened.current) countryTrigger.current?.focus();
  }

  function chooseCountry() {
    if (!candidate) return;
    setCountry(candidate);
    setError("");
    closeCountry();
  }

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    if (showName && !name.trim()) {
      setNotice("Enter your full name");
      return;
    }
    const issue = phoneError(phone, country);
    setError(issue);
    if (issue) return;
    if (signin) {
      if(enableOtp){setPhone("");setName("");router.push("/auth/otp");return;}
      setNotice("Sign-in is not connected. No verification code has been sent.");
      return;
    }
    setStage("password");
    setError("");
    requestAnimationFrame(() => title.current?.focus());
  }

  function submitPassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    setPassword("");
    setName("");
    setPhone("");
    setError("");
    if(enableOtp){router.push("/auth/otp");return;}
    setStage("complete");
    requestAnimationFrame(() => title.current?.focus());
  }

  function back() {
    setStage("details");
    setPassword("");
    setError("");
    setNotice("");
    requestAnimationFrame(() => title.current?.focus());
  }

  return (
    <main className="auth-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
      {stage !== "complete" && <div className="auth-top px-4">
        {stage === "password" ? <button className="auth-back" type="button" aria-label="Back to account details" onClick={back}><UiIcon name="back" /></button> : <a className="auth-back" href="/onboarding" aria-label="Back to onboarding"><UiIcon name="back" /></a>}
      </div>}

      {stage === "details" && <>
        <header className="auth-heading px-4">
          <h1 ref={title} tabIndex={-1}>{signin ? "Sign in to your account" : "Create your account"}</h1>
          <p>{signin ? "Welcome back to Drops." : "Start your shopping adventure with Drops now and discover your own shoe style."}</p>
        </header>
        <div className="auth-content px-4">
          <form onSubmit={submitDetails} noValidate>
            {showName && <div className="auth-field">
              <label htmlFor="auth-name">Full name</label>
              <div className="auth-input"><UiIcon name="person" /><input id="auth-name" autoComplete="off" placeholder="Enter your full name" value={name} onChange={e => setName(e.target.value)} required /></div>
            </div>}
            <div className="auth-field">
              <label htmlFor="auth-phone">Phone number</label>
              <div className={"auth-input auth-phone" + (error ? " auth-invalid" : "")}>
                <button ref={countryTrigger} type="button" className="auth-country-trigger" aria-label={"Select country code, " + country.name + " +" + country.code} aria-haspopup="dialog" aria-expanded={sheet} onClick={() => { setCandidate(null); setSheet(true); }}>
                  <span aria-hidden="true" className="auth-flag">{country.flag}</span><span>+{country.code}</span><UiIcon name="chevron" />
                </button>
                <input id="auth-phone" type="tel" inputMode="tel" autoComplete="off" placeholder="Phone number" value={phone} onChange={e => { setPhone(e.target.value); if (error) setError(""); }} required aria-invalid={!!error} aria-describedby={error ? "auth-phone-error" : undefined} />
              </div>
              {error && <ErrorText id="auth-phone-error">{error}</ErrorText>}
            </div>
            <button className="auth-button auth-primary auth-submit" type="submit" disabled={!formValid}>{signin ? "Sign in" : "Sign up"}</button>
          </form>
          <SocialButtons signin={signin} onUnavailable={provider => setNotice(provider + " authentication is not connected in this prototype.")} />
          {notice && <p className="auth-notice" role="status">{notice}</p>}
          <p className="auth-demo-note">Prototype only. Use sample details; no account or SMS will be created.</p>
        </div>
      </>}

      {stage === "password" && <>
        <header className="auth-heading px-4">
          <h1 ref={title} tabIndex={-1}>Create your password</h1>
          <p>Ensure your password is strong and secure; do not use easily guessable combinations for maximum security.</p>
        </header>
        <form className="auth-password-form flex flex-1 flex-col" onSubmit={submitPassword} noValidate>
          <div className="auth-content px-4">
            <div className="auth-field">
              <label htmlFor="auth-password">Password</label>
              <div className={"auth-input" + (error ? " auth-invalid" : "")}>
                <UiIcon name="lock" />
                <input id="auth-password" type={showPassword ? "text" : "password"} autoComplete="off" placeholder="Password" value={password} onChange={e => { setPassword(e.target.value); if (error) setError(""); }} required aria-invalid={!!error} aria-describedby={error ? "auth-password-error" : undefined} />
                <button className="auth-icon-button" type="button" aria-label={showPassword ? "Hide password" : "Show password"} aria-pressed={showPassword} onClick={() => setShowPassword(v => !v)}><UiIcon name={showPassword ? "eye-off" : "eye"} /></button>
              </div>
              {error && <ErrorText id="auth-password-error">{error}</ErrorText>}
            </div>
            <p className="auth-demo-note">Use a sample password only. It stays in this screen and is never sent to a server.</p>
          </div>
          <footer className="auth-footer"><button className="auth-button auth-primary" type="submit">Continue</button></footer>
        </form>
      </>}

      {stage === "complete" && <>
        <section className="auth-complete flex flex-1 flex-col items-center justify-center px-4 text-center">
          <svg aria-hidden="true" className="auth-success-icon" viewBox="0 0 120 120" width="120" height="120"><circle cx="60" cy="60" r="60" fill="#e9f5ee" /><path d="M89.869 45.743L60 75.504 47.847 63.351" stroke="#169953" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" fill="none" /></svg>
          <h1 ref={title} tabIndex={-1}>Your account has been<br /> successfully created.</h1>
          <p>Your account is ready! Come on, find<br /> cool shoes that suit your style.</p>
          <p className="auth-demo-note" role="status">Design preview — no real account was created.</p>
        </section>
        <footer className="auth-footer"><a className="auth-button auth-primary" href="/home" aria-label="Start shopping in demo mode">Start shopping</a><a className="auth-return" href="/onboarding">Return to onboarding</a></footer>
      </>}

      {stage === "details" && <dialog ref={dialog} className="auth-sheet" aria-labelledby="country-heading" onClose={closeCountry} onCancel={() => setSheet(false)} onClick={e => { if (e.target === e.currentTarget) { const r = e.currentTarget.getBoundingClientRect(); if (e.clientY < r.top || e.clientX < r.left || e.clientX > r.right) closeCountry(); } }}>
        <div className="auth-sheet-body">
          <div className="auth-sheet-handle" />
          <button className="auth-sheet-close auth-icon-button" aria-label="Close country selector" type="button" onClick={closeCountry}>×</button>
          <header className="auth-sheet-heading">
            <h2 id="country-heading">Select your country number</h2>
            <p>Select your country code so we can send you verification quickly.</p>
          </header>
          <fieldset className="auth-country-list">
            <legend className="sr-only">Country code</legend>
            {countries.map(item => <label key={item.id} className={"auth-country-row" + (candidate?.id === item.id ? " auth-country-selected" : "")}>
              <input className="sr-only" type="radio" name="country" checked={candidate?.id === item.id} onChange={() => setCandidate(item)} />
              <span className="auth-flag" aria-hidden="true">{item.flag}</span><span className="flex-1">{item.name}</span><span>+{item.code}</span>
            </label>)}
          </fieldset>
          <footer className="auth-sheet-footer"><button type="button" className="auth-button auth-primary" disabled={!candidate} onClick={chooseCountry}>Checkout</button></footer>
        </div>
      </dialog>}
    </main>
  );
}
