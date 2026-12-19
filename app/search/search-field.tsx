"use client";
import type {KeyboardEventHandler,RefObject} from "react";
import Link from "next/link";
import {ShopIcon} from "../home/components/shop-icons";
import {SEARCH_QUERY_LIMIT} from "../shared/search-model";

type SearchFieldProps={id:string;value:string;onChange:(value:string)=>void;className?:string;openHref?:string;onClear?:()=>void;submit?:boolean;inputRef?:RefObject<HTMLInputElement|null>;onKeyDown?:KeyboardEventHandler<HTMLInputElement>;describedBy?:string;placeholder?:string;label?:string;maxLength?:number};
export function SearchField({id,value,onChange,className="",openHref,onClear,submit=false,inputRef,onKeyDown,describedBy,placeholder="What are you looking for?",label="Search shoes",maxLength=SEARCH_QUERY_LIMIT}:SearchFieldProps){
 return <div className={"home-search search-field "+className}>
  <ShopIcon name="search" size={20}/>
  <label htmlFor={id} className="sr-only">{label}</label>
  <input ref={inputRef} id={id} type="search" value={value} onChange={e=>onChange(e.target.value)} onKeyDown={onKeyDown} placeholder={placeholder} autoComplete="off" maxLength={maxLength} aria-describedby={describedBy}/>
  {onClear&&value&&<button type="button" className="search-field-clear" aria-label="Clear search input" onClick={onClear}>×</button>}
  {openHref&&<Link href={openHref} className="search-field-open" aria-label="Search full catalog">Search all</Link>}
  {submit&&<button type="submit" className="search-field-submit">Search</button>}
 </div>;
}
