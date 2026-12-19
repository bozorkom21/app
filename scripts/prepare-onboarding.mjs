import { readFile, mkdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const source = await readFile(path.join(root, "design/onboarding.svg"), "utf8");
const output = path.join(root, "public/generated/onboarding");
const patternIds = [0, 1, 2, 3, 5, 6];
const sizes = [128, 256, 384];
const inputHash = createHash("sha256").update(source).digest("hex");
await mkdir(output, { recursive: true });

const images = new Map([...source.matchAll(/<image\b[^>]*\bid="([^"]+)"[^>]*\/>/g)].map(match => [match[1], match[0]]));
const patterns = new Map([...source.matchAll(/<pattern\b[^>]*\bid="([^"]+)"[^>]*>[\s\S]*?<\/pattern>/g)].map(match => [match[1], match[0]]));
if (images.size !== 6 || patterns.size !== 11) throw new Error("Unexpected onboarding source structure");

let totalBytes = 0;
for (const [index, patternId] of patternIds.entries()) {
  const pattern = patterns.get("pattern" + patternId + "_12_8590");
  const use = pattern?.match(/<use\b[^>]*xlink:href="#([^"]+)"[^>]*transform="([^"]+)"[^>]*\/>/);
  const image = use && images.get(use[1]);
  if (!image || !use) throw new Error("Missing original asset " + patternId);
  if (!/xlink:href="data:image\/png;base64,[A-Za-z0-9+/=]+"/.test(image)) throw new Error("Unsupported original image");
  for (const size of sizes) {
    // Reproduce Figma's objectBoundingBox pattern transform inside the square.
    // Rasterize only the product image, never the screen or its text.
    const tile = '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="' + size + '" height="' + size + '" viewBox="0 0 128 128"><rect width="128" height="128" fill="#F0F0F0"/><g transform="scale(128)"><g transform="' + use[2] + '">' + image + '</g></g></svg>';
    const file = path.join(output, "shoe-" + index + "-" + size + ".webp");
    const { data, info } = await sharp(Buffer.from(tile)).webp({ quality: 84, effort: 4 }).toBuffer({ resolveWithObject: true });
    if (info.width !== size || info.height !== size || info.format !== "webp") throw new Error("Invalid generated tile");
    await writeFile(file, data);
    totalBytes += data.length;
    console.log(path.basename(file) + ": " + data.length + " bytes");
  }
}
console.log("Onboarding: 18 WebP variants, " + totalBytes + " total bytes; source SHA256 " + inputHash);
