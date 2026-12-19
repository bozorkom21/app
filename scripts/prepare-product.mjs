import {readFile,mkdir,writeFile} from "node:fs/promises";
import {createHash} from "node:crypto";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd(),output=path.join(root,"public/generated/product");
await mkdir(output,{recursive:true});
const sources=await Promise.all(["product","home","explore"].map(n=>readFile(path.join(root,"design",n+".svg"),"utf8")));
const suffix=["12_2182","8_3004","58_3290"];
function parse(svg){return {
 images:new Map([...svg.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m=>[m[1],m[0]])),
 patterns:new Map([...svg.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m=>[m[1],m[0]]))
};}
const parsed=sources.map(parse);
if(parsed[0].images.size!==6||parsed[0].patterns.size!==6)throw Error("Unexpected product source structure");
function asset(file,id){
 const p=parsed[file],u=p.patterns.get("pattern"+id+"_"+suffix[file])?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
 const image=u&&p.images.get(u[1]),payload=image?.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
 if(!image||!u||!payload)throw Error("Missing product image "+file+":"+id);
 return {image,payload,transform:u[2]};
}
for(const [id,file,previous] of [[0,1,8],[1,1,1],[2,2,13],[3,1,12],[4,1,11]]){
 const a=asset(0,id),b=asset(file,previous);
 if(a.payload!==b.payload||a.transform!==b.transform)throw Error("Shared product asset mismatch "+id);
}
const items=[
 {id:0,name:"court-hero",w:308,h:132,sizes:[308,616,924],background:false},
 {id:5,name:"product-0",w:172,h:164,sizes:[172,344,516],background:true}
];
let count=0,total=0;
for(const item of items){
 const a=asset(0,item.id);
 for(const width of item.sizes){
  const height=Math.round(width*item.h/item.w);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+item.w+' '+item.h+'" preserveAspectRatio="none">'+(item.background?'<rect width="'+item.w+'" height="'+item.h+'" fill="#F0F0F0"/>':'')+'<g transform="scale('+item.w+' '+item.h+')"><g transform="'+a.transform+'">'+a.image+'</g></g></svg>';
  const {data,info}=await sharp(Buffer.from(svg)).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
  if(info.width!==width||info.height!==height||info.format!=="webp")throw Error("Invalid product asset");
  const name=item.name+"-"+width+".webp";
  await writeFile(path.join(output,name),data);total+=data.length;count++;
  console.log(name+": "+data.length+" bytes");
 }
}
console.log("Product: "+count+" new WebP variants, "+total+" total bytes; 5 shared PNG/crop references verified; SHA256 "+createHash("sha256").update(sources[0]).digest("hex"));

const cartSource=await readFile(path.join(root,"design/add-cart.svg"),"utf8");
const cartParsed=parse(cartSource);
if(cartParsed.images.size!==2||cartParsed.patterns.size!==3)throw Error("Unexpected add-cart source structure");
for(const [cartId,productId] of [[0,0],[1,1],[2,0]]){
 const use=cartParsed.patterns.get("pattern"+cartId+"_21_3706")?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
 const image=use&&cartParsed.images.get(use[1]);
 const payload=image?.match(/xlink:href="data:image\/png;base64,([A-Za-z0-9+/=]+)"/)?.[1];
 const previous=asset(0,productId);
 if(!use||!payload||payload!==previous.payload||use[2]!==previous.transform)throw Error("Add to cart shared asset mismatch "+cartId);
}
console.log("Add to cart: 3 shared PNG/crop references verified; 0 new WebP variants");
