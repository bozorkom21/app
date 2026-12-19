import {readFile,readdir,access} from "node:fs/promises";
import {createHash} from "node:crypto";
const mapping=[
  [
    "splashscreen.svg",
    "app/splash/page.tsx"
  ],
  [
    "onboarding.svg",
    "app/onboarding/page.tsx"
  ],
  [
    "login.svg",
    "app/auth/preview/[screen]/page.tsx"
  ],
  [
    "login-1.svg",
    "app/auth/preview/[screen]/page.tsx"
  ],
  [
    "login-2.svg",
    "app/auth/preview/[screen]/page.tsx"
  ],
  [
    "login-3.svg",
    "app/auth/preview/[screen]/page.tsx"
  ],
  [
    "login-4.svg",
    "app/auth/preview/[screen]/page.tsx"
  ],
  [
    "login-5.svg",
    "app/auth/preview/[screen]/page.tsx"
  ],
  [
    "home.svg",
    "app/home/page.tsx"
  ],
  [
    "explore.svg",
    "app/explore/page.tsx"
  ],
  [
    "store.svg",
    "app/store/page.tsx"
  ],
  [
    "store-1.svg",
    "app/store/preview/share/page.tsx"
  ],
  [
    "product.svg",
    "app/product/[id]/page.tsx"
  ],
  [
    "add-cart.svg",
    "app/product/preview/add-cart/page.tsx"
  ],
  [
    "wishlist.svg",
    "app/wishlist/preview/[screen]/page.tsx"
  ],
  [
    "wishlist-2.svg",
    "app/wishlist/preview/[screen]/page.tsx"
  ],
  [
    "wishlist-drag.svg",
    "app/wishlist/preview/[screen]/page.tsx"
  ],
  [
    "wishlist-folder-1.svg",
    "app/wishlist/preview/[screen]/page.tsx"
  ],
  [
    "cart.svg",
    "app/cart/preview/[screen]/page.tsx"
  ],
  [
    "cart-2.svg",
    "app/cart/preview/[screen]/page.tsx"
  ],
  [
    "checkout.svg",
    "app/checkout/preview/page.tsx"
  ],
  [
    "add-review.svg",
    "app/review/preview/page.tsx"
  ],
  [
    "message.svg",
    "app/message/preview/page.tsx"
  ],
  [
    "profile.svg",
    "app/profile/preview/page.tsx"
  ]
];
const files=(await readdir("design")).filter(f=>f.endsWith(".svg")).sort();
if(JSON.stringify(files)!==JSON.stringify(mapping.map(([name])=>name).sort()))throw Error("Design manifest mismatch");
const hashes=new Set();
for(const [name,route] of mapping){
 const content=await readFile("design/"+name);await access(route);
 const sha=createHash("sha1").update("blob "+content.length+"\0").update(content).digest("hex");
 hashes.add(sha);console.log(name+" "+sha+" -> "+route);
}
if(hashes.size!==23)throw Error("Expected 23 unique original blobs");
console.log("Design audit: 24 source files, 23 unique blobs, 24 mapped implementation entries; route file existence only, not visual QA");
