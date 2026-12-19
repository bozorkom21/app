// The share payload is intentionally separate from the local navigation URL.
export type ProductSharePayload={title:string;url:string};
export type ShareResult={status:"success"|"cancel"|"error"|"unsupported";method:"native"|"clipboard"|"fallback"};
export type ShareFeedback={status:"idle"|"busy"}|ShareResult;
const validId=(id:unknown):id is string=>typeof id==="string"&&/^[a-z0-9][a-z0-9-]{0,79}$/.test(id);
export function canonicalProductShare(origin:string,id:string,title:string,canonicalPath:string):ProductSharePayload|null{
 if(!validId(id)||canonicalPath!=="/product/"+id||!title.trim())return null;
 try{
  const base=new URL(origin);
  if(!["http:","https:"].includes(base.protocol)||base.origin!==origin||base.username||base.password)return null;
  return {title:title.trim(),url:new URL(canonicalPath,base.origin).href};
 }catch{return null;}
}
export function isShareHash(hash:unknown){return hash==="#share";}
// Keep the full local query, but do not include it in canonicalProductShare.
export function shareSheetHref(productHref:string,id:string,open:boolean,previousHash=""){
 const base=productHref.split("#")[0],path=base.split("?")[0];
 if(!validId(id)||path!=="/product/"+id)return null;
 return base+(open?"#share":previousHash==="#specifications"?"#specifications":"");
}
export async function nativeProductShare(payload:ProductSharePayload,share?:((data:ProductSharePayload)=>Promise<void>),canShare?:((data:ProductSharePayload)=>boolean)):Promise<ShareResult>{
 if(!share)return {status:"unsupported",method:"native"};
 try{
  if(canShare&&!canShare(payload))return {status:"unsupported",method:"native"};
  await share(payload);return {status:"success",method:"native"};
 }catch(error){
  return {status:typeof error==="object"&&error!==null&&"name" in error&&error.name==="AbortError"?"cancel":"error",method:"native"};
 }
}
export async function copyProductShare(url:string,write?:((value:string)=>Promise<void>),fallback?:((value:string)=>boolean),isCurrent:()=>boolean=()=>true):Promise<ShareResult>{
 if(!isCurrent())return {status:"cancel",method:"clipboard"};
 if(write){
  try{await write(url);return {status:"success",method:"clipboard"};}catch{/* Try the selected text fallback only while the original dialog is active. */}
 }
 if(!isCurrent())return {status:"cancel",method:"clipboard"};
 if(fallback){
  try{if(fallback(url))return {status:"success",method:"fallback"};}catch{/* Manual selection remains available. */}
 }
 return {status:write?"error":"unsupported",method:write?"clipboard":"fallback"};
}
export function shareFeedbackMessage(result:ShareFeedback){
 switch(result.status){
 case "idle":return "Only the product title and clean link are shared. Your browsing context stays here.";
 case "busy":return "Waiting for your device…";
 case "success":return result.method==="native"?"Share action completed on your device.":"Link copied.";
 case "cancel":return "Sharing cancelled. Nothing else was sent by DROPS.";
 case "unsupported":return result.method==="native"?"Native sharing is not supported here. Use Copy link instead.":"Automatic copying is not supported. Select and copy the link manually.";
 case "error":return result.method==="native"?"Could not complete sharing. Try again or copy the link.":"Could not copy automatically. Select and copy the link manually.";
 }
}
