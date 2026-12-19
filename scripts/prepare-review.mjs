import {readFile,mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd(),out=path.join(root,"public/generated/review");
await mkdir(out,{recursive:true});
const sources=await Promise.all(["add-review","product"].map(n=>readFile(path.join(root,"design",n+".svg"),"utf8")));
const suffix=["109_20993","12_2182"];
function parse(svg){return {images:new Map([...svg.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m=>[m[1],m[0]])),patterns:new Map([...svg.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m=>[m[1],m[0]]))};}
const parsed=sources.map(parse);
function asset(f,i){
 const p=parsed[f],u=p.patterns.get("pattern"+i+"_"+suffix[f])?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
 const image=u&&p.images.get(u[1]),payload=image?.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
 if(!u||!image||!payload)throw Error("Missing review asset "+f+":"+i);
 return {image,payload,transform:u[2]};
}
if(parsed[0].images.size!==2||parsed[0].patterns.size!==2)throw Error("Review source structure changed");
const a=asset(0,0),previous=asset(1,0);
if(a.payload!==previous.payload||a.transform===previous.transform)throw Error("Review expected shared PNG and distinct crop changed");
let count=0,total=0;
for(const item of [{id:0,name:"court-thumb",w:100,x:0},{id:1,name:"sample-photo",w:134,x:-17}]){
 const a=asset(0,item.id);
 for(const width of [100,200,300]){
  const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+width+'" viewBox="0 0 100 100"><rect width="100" height="100" fill="#F0F0F0"/><g transform="translate('+item.x+' 0) scale('+item.w+' 100)"><g transform="'+a.transform+'">'+a.image+'</g></g></svg>';
  const {data,info}=await sharp(Buffer.from(svg)).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
  if(info.width!==width||info.height!==width||info.format!=="webp")throw Error("Invalid review crop");
  await writeFile(path.join(out,item.name+"-"+width+".webp"),data);total+=data.length;count++;
 }
}
console.log("Review: "+count+" new WebP variants, "+total+" total bytes; shared Courtblock PNG verified, separate crop and original review media");
