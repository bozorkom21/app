import {readFile,mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd(),out=path.join(root,"public/generated/cart");
await mkdir(out,{recursive:true});
const names=["cart","cart-2","home","product"];
const sources=await Promise.all(names.map(n=>readFile(path.join(root,"design",n+".svg"),"utf8")));
const suffix=["30_4343","30_4785","8_3004","12_2182"];
function parse(svg){return {images:new Map([...svg.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m=>[m[1],m[0]])),patterns:new Map([...svg.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m=>[m[1],m[0]]))};}
const parsed=sources.map(parse);
function asset(f,i){
 const p=parsed[f],u=p.patterns.get("pattern"+i+"_"+suffix[f])?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
 const image=u&&p.images.get(u[1]),payload=image?.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
 if(!u||!image||!payload)throw Error("Missing cart asset "+f+":"+i);
 return {image,payload,transform:u[2]};
}
for(let i=0;i<4;i++){const a=asset(0,i),b=asset(1,i);if(a.payload!==b.payload||a.transform!==b.transform)throw Error("Cart shared crop changed "+i);}
for(const [i,f,j] of [[0,2,12],[1,2,9],[2,3,5],[3,2,11]]){const a=asset(0,i),b=asset(f,j);if(a.payload!==b.payload)throw Error("Cart PNG changed "+i);}
if(asset(1,4).payload!==asset(0,2).payload)throw Error("Remove preview PNG changed");
const crops=[...Array.from({length:4},(_,i)=>({f:0,i,name:"thumb-"+i,w:100,h:100,sizes:[100,200,300]})),{f:1,i:4,name:"delete-nb",w:270,h:140,sizes:[270,540,810]}];
let count=0,total=0;
for(const c of crops){const a=asset(c.f,c.i);for(const width of c.sizes){
 const height=Math.round(width*c.h/c.w);
 const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+c.w+' '+c.h+'" preserveAspectRatio="none"><rect width="'+c.w+'" height="'+c.h+'" fill="#F0F0F0"/><g transform="scale('+c.w+' '+c.h+')"><g transform="'+a.transform+'">'+a.image+'</g></g></svg>';
 const {data,info}=await sharp(Buffer.from(svg)).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
 if(info.width!==width||info.height!==height||info.format!=="webp")throw Error("Invalid cart image");
 await writeFile(path.join(out,c.name+"-"+width+".webp"),data);total+=data.length;count++;
}}
console.log("Cart: "+count+" new WebP variants, "+total+" total bytes; 4 shared crop references and 5 PNG references verified");
