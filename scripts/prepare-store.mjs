import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const root=process.cwd();
const output=path.join(root,"public/generated/store");
await mkdir(output,{recursive:true});
const names=["store","store-1","home","explore"];
const sources=await Promise.all(names.map(n=>readFile(path.join(root,"design",n+".svg"),"utf8")));
function parse(svg){
  return {
    images:new Map([...svg.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m=>[m[1],m[0]])),
    patterns:new Map([...svg.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m=>[m[1],m[0]]))
  };
}
const parsed=sources.map(parse);
const suffixes=["61_3623","69_6753","8_3004","58_3290"];
if(parsed[0].images.size!==7||parsed[0].patterns.size!==7||parsed[1].images.size!==5||parsed[1].patterns.size!==6)throw new Error("Store source structure changed");
function asset(file,id){
  const p=parsed[file];
  const use=p.patterns.get("pattern"+id+"_"+suffixes[file])?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
  const image=use&&p.images.get(use[1]);
  const payload=image?.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
  if(!image||!use||!payload)throw new Error("Missing source asset "+file+":"+id);
  return {image,transform:use[2],payload};
}
for(const [f,i,g,j] of [[0,0,2,0],[1,0,2,0],[1,5,2,0],[0,5,3,16]]){
  const a=asset(f,i),b=asset(g,j);
  if(a.payload!==b.payload||a.transform!==b.transform)throw new Error("Shared store asset mismatch "+f+":"+i);
}
const items=[
  ...[1,2,3,4,6].map(id=>({file:0,id,name:"product-"+id,w:172,h:164,sizes:[172,344,516]})),
  ...[1,2,3,4].map(id=>({file:1,id,name:"category-"+id,w:44,h:44,sizes:[44,88,132]})),
  {file:1,id:5,name:"logo",w:120,h:120,sizes:[120,240,360]},
];
let bytes=0,count=0;
for(const item of items){
  const a=asset(item.file,item.id);
  for(const width of item.sizes){
    const height=Math.round(width*item.h/item.w);
    const tile='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+item.w+' '+item.h+'" preserveAspectRatio="none"><rect width="'+item.w+'" height="'+item.h+'" fill="#F0F0F0"/><g transform="scale('+item.w+' '+item.h+')"><g transform="'+a.transform+'">'+a.image+'</g></g></svg>';
    const {data,info}=await sharp(Buffer.from(tile)).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
    if(info.width!==width||info.height!==height||info.format!=="webp")throw new Error("Invalid store image");
    const name=item.name+"-"+width+".webp";
    await writeFile(path.join(output,name),data);
    bytes+=data.length;count++;
    console.log(name+": "+data.length+" bytes");
  }
}
console.log("Store: "+count+" new WebP variants, "+bytes+" total bytes; 4 shared pattern references verified");
for(let i=0;i<2;i++)console.log(names[i]+" SHA256 "+createHash("sha256").update(sources[i]).digest("hex"));
