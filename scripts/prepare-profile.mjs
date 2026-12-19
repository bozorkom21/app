import {readFile,mkdir,writeFile} from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
const root=process.cwd(),out=path.join(root,"public/generated/profile");
await mkdir(out,{recursive:true});
const svg=await readFile(path.join(root,"design/profile.svg"),"utf8");
const patterns=[...svg.matchAll(/<pattern\b[^>]*id="([^"]+)"[^>]*>\s*<use xlink:href="#([^"]+)" transform="([^"]+)"\/>/g)];
const images=new Map([...svg.matchAll(/<image\b[^>]*id="([^"]+)"[^>]*xlink:href="data:image\/png;base64,([^"]+)"/g)].map(m=>[m[1],m[2]]));
if(patterns.length!==1||images.size!==1||patterns[0][3]!=="scale(0.00333333)")throw Error("Profile crop source changed");
const payload=images.get(patterns[0][2]);if(!payload)throw Error("Profile photo missing");
const input=Buffer.from(payload,"base64"),meta=await sharp(input).metadata();
if(meta.width!==300||meta.height!==300)throw Error("Unexpected original avatar geometry");
let total=0;
for(const width of [48,96,144]){
 const {data,info}=await sharp(input).resize(width,width,{fit:"cover"}).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
 if(info.width!==width||info.height!==width||info.format!=="webp")throw Error("Invalid avatar");
 await writeFile(path.join(out,"avatar-"+width+".webp"),data);total+=data.length;
}
console.log("Profile: 3 new WebP variants, "+total+" total bytes");
