import type {ReactNode,RefObject} from "react";
import Link from "next/link";
import {UiIcon} from "./icons";

type AuthResultProps={
 title:ReactNode;
 description:ReactNode;
 note:string;
 primary:{href:string;label:string;ariaLabel?:string};
 secondary?:{href:string;label:string};
 headingRef?:RefObject<HTMLHeadingElement|null>;
};
export function AuthResult({title,description,note,primary,secondary,headingRef}:AuthResultProps){
 return <>
  <section className="auth-complete flex flex-1 flex-col items-center justify-center px-4 text-center" aria-labelledby="auth-result-heading">
   <UiIcon name="success"/>
   <h1 id="auth-result-heading" ref={headingRef} tabIndex={-1}>{title}</h1>
   <p>{description}</p>
   <p className="auth-demo-note" role="status">{note}</p>
  </section>
  <footer className="auth-footer">
   <Link className="auth-button auth-primary" href={primary.href} aria-label={primary.ariaLabel}>{primary.label}</Link>
   {secondary&&<Link className="auth-return" href={secondary.href}>{secondary.label}</Link>}
  </footer>
 </>;
}
