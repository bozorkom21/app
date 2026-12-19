import {readFile,mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd(),out=path.join(root,"public/generated/wishlist");
await mkdir(out,{recursive:true});
const names=["wishlist","wishlist-2","wishlist-drag","wishlist-folder-1","home","explore","store"];
const sources=await Promise.all(names.map(n=>readFile(path.join(root,"design",n+".svg"),"utf8")));
if(sources[1]!==sources[2])throw Error("Wishlist duplicate source changed");
const suffix=["70_7452","78_6111","78_6111","75_9201","8_3004","58_3290","61_3623"];
function parse(svg){return {images:new Map([...svg.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m=>[m[1],m[0]])),patterns:new Map([...svg.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m=>[m[1],m[0]]))};}
const parsed=sources.map(parse);
function asset(f,i){
 const p=parsed[f],u=p.patterns.get("pattern"+i+"_"+suffix[f])?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
 const image=u&&p.images.get(u[1]),payload=image?.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
 if(!u||!image||!payload)throw Error("Missing asset "+f+":"+i);
 return {image,payload,transform:u[2]};
}
const shared=[[0,4,6,2],[0,5,4,9],[0,6,5,16],[0,7,4,11],[1,3,0,0],[1,4,0,1],[1,5,0,2],[1,6,0,3],[1,7,0,5],[1,8,0,4],[1,9,0,6],[1,10,0,7],[3,0,0,4],[3,1,0,6]];
for(const [f,i,g,j] of shared){const a=asset(f,i),b=asset(g,j);if(a.payload!==b.payload||a.transform!==b.transform)throw Error("Shared wishlist crop changed "+f+":"+i);}
const crops=[...Array.from({length:4},(_,i)=>({f:0,i,name:"decor-"+i,w:44,h:44,sizes:[44,88,132]})),...Array.from({length:3},(_,i)=>({f:1,i,name:"cover-"+i,w:85,h:77,sizes:[85,170,255]}))];
let count=0,total=0;
for(const c of crops){
 const a=asset(c.f,c.i);
 for(const width of c.sizes){
  const height=Math.round(width*c.h/c.w);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+c.w+' '+c.h+'" preserveAspectRatio="none"><rect width="'+c.w+'" height="'+c.h+'" fill="white"/><g transform="scale('+c.w+' '+c.h+')"><g transform="'+a.transform+'">'+a.image+'</g></g></svg>';
  const {data,info}=await sharp(Buffer.from(svg)).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
  if(info.width!==width||info.height!==height)throw Error("Invalid wishlist image");
  await writeFile(path.join(out,c.name+"-"+width+".webp"),data);total+=data.length;count++;
 }
}
console.log("Wishlist: "+count+" new WebP variants, "+total+" total bytes; "+shared.length+" shared references verified; duplicate SVG confirmed");
