import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const root=process.cwd();
const source=await readFile(path.join(root,"design/explore.svg"),"utf8");
const home=await readFile(path.join(root,"design/home.svg"),"utf8");
const output=path.join(root,"public/generated/explore");
await mkdir(output,{recursive:true});
function parse(svg){
  const images=new Map([...svg.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m=>[m[1],m[0]]));
  const patterns=new Map([...svg.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m=>[m[1],m[0]]));
  return {images,patterns};
}
const explore=parse(source),previous=parse(home);
if(explore.images.size!==15||explore.patterns.size!==19)throw new Error("Unexpected explore.svg structure");
function asset(parsed,id,suffix){
  const use=parsed.patterns.get("pattern"+id+"_"+suffix)?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
  const image=use&&parsed.images.get(use[1]);
  if(!image||!use)throw new Error("Missing source pattern "+id);
  const payload=image.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
  if(!payload)throw new Error("Invalid PNG "+id);
  return {image,transform:use[2],payload};
}
const shared=[[0,0],[1,1],[2,2],[3,3],[4,4],[5,5],[10,9],[11,10],[12,11],[14,11],[15,11],[17,10],[18,11]];
for(const [id,homeId] of shared){
  const a=asset(explore,id,"58_3290"),b=asset(previous,homeId,"8_3004");
  if(a.payload!==b.payload||a.transform!==b.transform)throw new Error("Shared asset differs: "+id);
}
const items=[
  ...[6,7,8,9].map(id=>({id,name:"brand-"+id,w:60,h:60,sizes:[60,120,180]})),
  {id:13,name:"product-4",w:172,h:164,sizes:[172,344,516]},
  {id:16,name:"product-5",w:172,h:164,sizes:[172,344,516]},
];
let total=0,count=0;
for(const item of items){
  const a=asset(explore,item.id,"58_3290");
  for(const width of item.sizes){
    const height=Math.round(width*item.h/item.w);
    const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+item.w+' '+item.h+'" preserveAspectRatio="none"><rect width="'+item.w+'" height="'+item.h+'" fill="#F0F0F0"/><g transform="scale('+item.w+' '+item.h+')"><g transform="'+a.transform+'">'+a.image+'</g></g></svg>';
    const {data,info}=await sharp(Buffer.from(svg)).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
    if(info.width!==width||info.height!==height||info.format!=="webp")throw new Error("Invalid WebP output");
    const name=item.name+"-"+width+".webp";
    await writeFile(path.join(output,name),data);
    total+=data.length;count++;
    console.log(name+": "+data.length+" bytes");
  }
}
console.log("Explore: "+count+" new WebP variants, "+total+" total bytes; "+shared.length+" shared pattern references verified; SHA256 "+createHash("sha256").update(source).digest("hex"));
