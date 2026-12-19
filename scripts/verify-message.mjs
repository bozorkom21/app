import {readFile} from "node:fs/promises";
import path from "node:path";
const sources=await Promise.all(["message","home"].map(n=>readFile(path.join(process.cwd(),"design",n+".svg"),"utf8")));
function parse(svg){const images=new Map([...svg.matchAll(/<image\b[^>]*id="([^"]+)"[^>]*xlink:href="data:image\/png;base64,([^"]+)"/g)].map(m=>[m[1],m[2]]));return new Map([...svg.matchAll(/<pattern\b[^>]*id="([^"]+)"[^>]*>\s*<use xlink:href="#([^"]+)" transform="([^"]+)"\/>/g)].map(m=>[m[1],{payload:images.get(m[2]),transform:m[3]}]));}
const [message,home]=sources.map(parse);
if(message.size!==5)throw Error("Message source structure changed");
for(const [i,j] of [[0,0],[1,2],[2,3],[3,5],[4,4]]){
 const a=message.get("pattern"+i+"_79_6988"),b=home.get("pattern"+j+"_8_3004");
 if(!a?.payload||!b?.payload||a.payload!==b.payload||a.transform!==b.transform)throw Error("Message shared logo mismatch "+i);
 for(const width of [60,120,180])await readFile(path.join(process.cwd(),"public/generated/home/brand-"+j+"-"+width+".webp"));
}
console.log("Message: 5 exact shared PNG/crop references verified; 0 new WebP variants");
