"use client";
import {useEffect,useRef,useState,type ChangeEvent,type FormEvent} from "react";
import Link from "next/link";
import type {Product} from "../home/data";
import {ShopImage} from "../home/components/shop-image";
import {ShopIcon} from "../home/components/shop-icons";
import {ReviewStar} from "./icons";
import {REVIEW_TAGS,REVIEW_TEXT_LIMIT,REVIEW_MEDIA_LIMIT,ORIGINAL_REVIEW,toggleReviewTag,validateReview,validateReviewMedia,matchesReviewMediaSignature,type ReviewRating,type ReviewTag} from "../shared/review-model";

type LocalPhoto={id:number;url:string};
export function ReviewFlow({product,title,preview=false}:{product:Product;title:string;preview?:boolean}){
 const [rating,setRating]=useState<ReviewRating>(preview?ORIGINAL_REVIEW.rating:0);
 const [tags,setTags]=useState<readonly ReviewTag[]>(preview?ORIGINAL_REVIEW.tags:[]);
 const [feedback,setFeedback]=useState(preview?ORIGINAL_REVIEW.feedback:"");
 const [sample,setSample]=useState(preview);
 const [photos,setPhotos]=useState<LocalPhoto[]>([]);
 const [busy,setBusy]=useState(false);
 const [mediaError,setMediaError]=useState("");
 const [status,setStatus]=useState("");
 const urls=useRef(new Set<string>()),counter=useRef(0),mounted=useRef(false),inflight=useRef(false);
 const input=useRef<HTMLInputElement>(null),ratingFirst=useRef<HTMLInputElement>(null),statusRef=useRef<HTMLParagraphElement>(null);
 const count=photos.length+(sample?1:0);
 useEffect(()=>{
  mounted.current=true;
  const allocated=urls.current;
  return ()=>{mounted.current=false;allocated.forEach(url=>URL.revokeObjectURL(url));allocated.clear();};
 },[]);
 function removePhoto(id:number,url:string){
  URL.revokeObjectURL(url);urls.current.delete(url);setPhotos(old=>old.filter(p=>p.id!==id));setStatus("");setMediaError("");
 }
 async function pick(e:ChangeEvent<HTMLInputElement>){
  const file=e.currentTarget.files?.[0];e.currentTarget.value="";
  if(!file||inflight.current)return;
  setStatus("");setMediaError("");
  const invalid=validateReviewMedia(file.type,file.size,count);
  if(invalid){setMediaError(invalid);return;}
  inflight.current=true;setBusy(true);
  try{
   const bytes=new Uint8Array(await file.slice(0,12).arrayBuffer());
   if(!mounted.current)return;
   if(!matchesReviewMediaSignature(file.type,bytes)){setMediaError("The file does not match its image format.");return;}
   const url=URL.createObjectURL(file);urls.current.add(url);
   const id=++counter.current;
   setPhotos(old=>[...old,{id,url}]);
  }catch{if(mounted.current)setMediaError("This photo could not be opened.");}
  finally{inflight.current=false;if(mounted.current)setBusy(false);}
 }
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();
  const error=validateReview({rating,tags,feedback});
  if(error){setStatus(error);if(rating===0)ratingFirst.current?.focus();else statusRef.current?.focus();return;}
  setStatus("Demo validation complete. Nothing was published or sent. No purchase was verified.");
  statusRef.current?.focus();
 }
 return <div className="shop-screen review-screen mx-auto flex w-full flex-col bg-white text-drops-splash">
  <header className="review-header px-4">
   <Link href={"/product/"+product.id} className="review-back" aria-label="Back to product"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m14 8-4 4 4 4"/></svg></Link>
   <h1>Rate your order</h1><span className="review-header-spacer"/>
  </header>
  <form className="flex flex-1 flex-col" onSubmit={submit}>
   <main className="review-main flex-1 px-4">
    <section className="review-product" aria-label="Sample product">
     <ShopImage group="review" name="court-thumb" width={100} height={100} variants={[100,200,300]} sizes="100px" alt={title} className="review-product-photo"/>
     <div><p className="review-muted">{product.brand}</p><h2>{title}</h2><p className="review-muted">{preview?"2 items":"Demo product · no verified purchase"}</p></div>
    </section>
    <p className="review-note">{preview?"Original design preview. The rating, photo and feedback below are fictional sample content from the supplied design, not a verified review.":"Local review demo. No purchase is verified, and no review will be published."}</p>
    <fieldset className="review-section review-quality"><legend>Product quality</legend><div className="review-stars">
     {([1,2,3,4,5] as const).map(n=><label key={n} className="review-star"><input ref={n===1?ratingFirst:undefined} type="radio" name="rating" value={n} checked={rating===n} onChange={()=>{setRating(n);setStatus("");}} aria-label={n+" out of 5 stars"}/><ReviewStar filled={rating>=n}/></label>)}
    </div><p className="sr-only" role="status">{rating?rating+" out of 5 selected":"No rating selected"}</p></fieldset>
    <section className="review-section review-media" aria-labelledby="review-media-heading"><h2 id="review-media-heading">Upload media</h2>
     <div className="review-media-grid">
      {sample&&<div className="review-media-tile"><ShopImage group="review" name="sample-photo" width={100} height={100} variants={[100,200,300]} sizes="100px" alt="Original sample review photograph" className="review-media-photo"/><button type="button" className="review-remove" aria-label="Remove sample photograph" onClick={()=>{setSample(false);setStatus("");}}>×</button></div>}
      {photos.map((p,i)=><div key={p.id} className="review-media-tile">
       {/* Object URLs remain local to the browser and are revoked on removal/unmount. */}
       {/* eslint-disable-next-line @next/next/no-img-element */}
       <img src={p.url} width={100} height={100} className="review-media-photo" alt={"Local photo "+(i+1)} onError={()=>{removePhoto(p.id,p.url);setMediaError("This photo could not be decoded.");}}/>
       <button type="button" className="review-remove" aria-label={"Remove local photo "+(i+1)} onClick={()=>removePhoto(p.id,p.url)}>×</button>
      </div>)}
      {count<REVIEW_MEDIA_LIMIT&&<button type="button" className="review-add-media" disabled={busy} onClick={()=>input.current?.click()} aria-label="Choose local photo"><span aria-hidden="true">+</span></button>}
     </div>
     <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} hidden/>
     <p className="review-note">Local photos only · JPEG, PNG or WebP · up to 3 photos, 5 MB each. Do not include personal information.</p>
     {mediaError&&<p className="review-error" role="alert">{mediaError}</p>}
    </section>
    <fieldset className="review-section review-tag-section"><legend>Saved as</legend><div className="review-tags">
     {REVIEW_TAGS.map(tag=><button type="button" key={tag} aria-pressed={tags.includes(tag)} className="review-tag" onClick={()=>{setTags(old=>toggleReviewTag(old,tag));setStatus("");}}>{tag}</button>)}
    </div></fieldset>
    <section className="review-section review-feedback"><label htmlFor="review-feedback">Feedback</label><textarea id="review-feedback" value={feedback} onChange={e=>{setFeedback(e.target.value);setStatus("");}} maxLength={REVIEW_TEXT_LIMIT} placeholder="Write optional feedback" autoComplete="off"/><p className="review-note review-counter">{feedback.length}/{REVIEW_TEXT_LIMIT}</p></section>
   </main>
   <footer className="review-footer"><button type="submit" disabled={busy}>Submit</button><p className="review-note">Validates locally only · nothing is published.</p><p ref={statusRef} tabIndex={-1} role="status" className="review-result">{status}</p></footer>
  </form>
 </div>;
}
