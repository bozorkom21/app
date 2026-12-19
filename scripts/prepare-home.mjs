import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const source = await readFile(path.join(root, "design/home.svg"), "utf8");
const output = path.join(root, "public/generated/home");
await mkdir(output, { recursive: true });
const images = new Map([...source.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(m => [m[1], m[0]]));
const patterns = new Map([...source.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(m => [m[1], m[0]]));
if (images.size !== 13 || patterns.size !== 13) throw new Error("Unexpected home.svg structure");
const assets = [
  ...Array.from({length: 6}, (_,i) => ({ id:i, name:"brand-"+i, w:60, h:60, sizes:[60,120,180], background:true })),
  {id:6,name:"banner-0",w:93.411,h:48.1734,sizes:[94,188,282],background:false},
  {id:7,name:"banner-1",w:116.188,h:50.9935,sizes:[117,234,351],background:false},
  {id:8,name:"banner-2",w:116.788,h:50.0519,sizes:[117,234,351],background:false},
  ...Array.from({length:4},(_,i)=>({id:i+9,name:"product-"+i,w:172,h:164,sizes:[172,344,516],background:true})),
];
let bytes=0, count=0;
for (const asset of assets) {
  const pattern = patterns.get("pattern"+asset.id+"_8_3004");
  const use = pattern?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
  const image = use && images.get(use[1]);
  if (!image || !use || !/xlink:href="data:image\/png;base64,[A-Za-z0-9+/=]+"/.test(image)) throw new Error("Invalid original asset "+asset.id);
  for (const width of asset.sizes) {
    const height=Math.round(width*asset.h/asset.w);
    const tile='<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="'+width+'" height="'+height+'" viewBox="0 0 '+asset.w+' '+asset.h+'" preserveAspectRatio="none">'+(asset.background?'<rect width="'+asset.w+'" height="'+asset.h+'" fill="#F0F0F0"/>':'')+'<g transform="scale('+asset.w+' '+asset.h+')"><g transform="'+use[2]+'">'+image+'</g></g></svg>';
    const {data,info}=await sharp(Buffer.from(tile)).webp({quality:84,effort:4}).toBuffer({resolveWithObject:true});
    if(info.width!==width||info.height!==height||info.format!=="webp")throw new Error("Invalid WebP output");
    const file=asset.name+"-"+width+".webp";
    await writeFile(path.join(output,file),data);
    bytes+=data.length;count++;
    console.log(file+": "+data.length+" bytes");
  }
}
console.log("Home: "+count+" WebP variants, "+bytes+" total bytes; source SHA256 "+createHash("sha256").update(source).digest("hex"));
