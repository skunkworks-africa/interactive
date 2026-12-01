import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import {createHash} from "node:crypto";
const origin="https://interactive.skunkworks.africa";
const root=path.resolve("dist");
const map=JSON.parse(await fs.readFile(path.join(root,"site-map.json"),"utf8"));
assert.equal(map.origin,origin);
const routes=map.routes.map(p=>{assert.match(p.route,/^\/(?:[a-z0-9-]+\/)*$/);assert.equal(p.canonical,origin+p.route);return p.route;});
assert.equal(new Set(routes).size,32);
const htmlPaths=routes.map(route=>[route,route.slice(1)+"index.html"]);
const assets=["sitemap.xml","robots.txt","search-index.json","ecosystem-manifest.json","site.webmanifest","assets/favicon-black.png","assets/favicon-white.png","assets/apple-touch-icon.png","assets/social-preview.png","favicon.ico","assets/app.mjs","assets/renderer.mjs","assets/workflows.mjs","assets/brand-tokens.css","assets/site.css"];
const pairs=[...htmlPaths,...assets.map(p=>["/"+p,p])];
const hash=data=>createHash("sha256").update(data).digest("hex");
async function verifyOne([route,file]){
 const expected=await fs.readFile(path.join(root,file));
 const response=await fetch(origin+route,{redirect:"error",cache:"no-store",signal:AbortSignal.timeout(20000)});
 assert.equal(response.status,200,route);
 const body=Buffer.from(await response.arrayBuffer());
 assert.equal(hash(body),hash(expected),route+" differs from tested deployment artifact");
 if(route.endsWith("/")){assert.match(response.headers.get("content-type")||"",/text\/html/i,route);assert.ok(body.toString().includes('rel="canonical" href="'+origin+route+'"'),route);}
}
let failures=[];
for(let attempt=0;attempt<4;attempt++){
 failures=[];
 for(let i=0;i<pairs.length;i+=5){const batch=pairs.slice(i,i+5);const result=await Promise.allSettled(batch.map(verifyOne));result.forEach((r,j)=>{if(r.status==="rejected")failures.push(batch[j][0]+": "+r.reason.message);});}
 if(!failures.length)break;if(attempt<3)await new Promise(resolve=>setTimeout(resolve,10000));
}
assert.deepEqual(failures,[],"Public release verification failed");
console.log("Verified "+routes.length+" production pages and "+assets.length+" supporting assets against the exact validated build.");
