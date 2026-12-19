import {readFile,mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd(),out=path.join(root,"public/generated/checkout");
await mkdir(out,{recursive:true});
const sources=await Promise.all(["checkout","cart"].map(n=>readFile(path.join(root,"design",n+".svg"),"utf8")));
const suffix=["32_7720","30_4343"];
function parse(svg){return {images:new Map([...svg.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m=>[m[1],m[0]])),patterns:new Map([...svg.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m=>[m[1],m[0]]))};}
const parsed=sources.map(parse);
function asset(f,i){
 const p=parsed[f],u=p.patterns.get("pattern"+i+"_"+suffix[f])?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
 const image=u&&p.images.get(u[1]),payload=image?.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
 if(!u||!image||!payload)throw Error("Missing checkout asset "+f+":"+i);
 return {image,payload,transform:u[2]};
}
if(parsed[0].images.size!==2||parsed[0].patterns.size!==2)throw Error("Checkout source structure changed");
const a=asset(0,0),b=asset(1,0);
if(a.payload!==b.payload||a.transform!==b.transform)throw Error("Checkout shared crop changed");
const logo=asset(0,1);
let bytes=0;
for(const width of [16,32,48]){
 const height=Math.round(width*6/15.8226);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 15.8226 6" preserveAspectRatio="none"><g transform="scale(15.8226 6)"><g transform="'+logo.transform+'">'+logo.image+'</g></g></svg>';
 const {data,info}=await sharp(Buffer.from(svg)).webp({lossless:true}).toBuffer({resolveWithObject:true});
 if(info.width!==width||info.height!==height||info.format!=="webp")throw Error("Invalid checkout logo");
 await writeFile(path.join(out,"qris-"+width+".webp"),data);bytes+=data.length;
}
console.log("Checkout: 3 new WebP variants, "+bytes+" total bytes; 1 exact shared PNG/crop reference verified");
