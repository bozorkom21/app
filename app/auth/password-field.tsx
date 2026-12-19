"use client";

import type {RefObject} from "react";
import {UiIcon} from "./icons";

type PasswordFieldProps={
 id:string;
 label:string;
 value:string;
 visible:boolean;
 onChange:(value:string)=>void;
 onToggle:()=>void;
 error?:string;
 describedBy?:string;
 inputRef?:RefObject<HTMLInputElement|null>;
 maxLength?:number;
 placeholder?:string;
};
export function PasswordField({id,label,value,visible,onChange,onToggle,error,describedBy,inputRef,maxLength,placeholder=label}:PasswordFieldProps){
 const errorId=id+"-error";
 const description=[describedBy,error?errorId:undefined].filter(Boolean).join(" ")||undefined;
 return <div className="auth-field">
  <label htmlFor={id}>{label}</label>
  <div className={"auth-input"+(error?" auth-invalid":"")}>
   <UiIcon name="lock"/>
   <input ref={inputRef} id={id} type={visible?"text":"password"} autoComplete="off" spellCheck={false} autoCapitalize="none" placeholder={placeholder} value={value} onChange={e=>onChange(e.target.value)} maxLength={maxLength} required aria-invalid={!!error} aria-describedby={description}/>
   <button className="auth-icon-button" type="button" aria-label={(visible?"Hide ":"Show ")+label.toLowerCase()} aria-pressed={visible} onClick={onToggle}><UiIcon name={visible?"eye-off":"eye"}/></button>
  </div>
  {error&&<p id={errorId} className="auth-error" role="alert"><UiIcon name="error"/>{error}</p>}
 </div>;
}
