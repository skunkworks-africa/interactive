import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import {fileURLToPath} from "node:url";
import {templates} from "../src/catalog.mjs";
async function check(){
 const root=fileURLToPath(new URL("../dist/",import.meta.url));
 const read=p=>fs.readFile(path.join(root,p),"utf8");
 const map=JSON.parse(await read("site-map.json")),sitemap=await read("sitemap.xml");
 assert.equal(map.origin,"https://interactive.skunkworks.africa");
 assert.equal(map.routes.length,32);
 assert.equal(new Set(map.routes.map(p=>p.route)).size,map.routes.length);
 const indexed=Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1]);
 assert.deepEqual(indexed,map.routes.filter(p=>p.indexable).map(p=>map.origin+p.route));
 assert.equal((await read("CNAME")).trim(),"interactive.skunkworks.africa");
 const titles=new Set(),descriptions=new Set();
 for(const p of map.routes){
  const html=await read(p.route.slice(1)+"index.html");
  assert.ok(html.includes('rel="canonical" href="'+map.origin+p.route+'"'),p.route);
  assert.equal([...html.matchAll(/<h1\b/g)].length,1,p.route);
  const title=html.match(/<title>([^<]+)<\/title>/)?.[1],description=html.match(/<meta name="description" content="([^"]+)"/)?.[1];assert.ok(title&&description,p.route);assert.ok(!titles.has(title)&&!descriptions.has(description),p.route);titles.add(title);descriptions.add(description);
  for(const field of ["og:title","og:description","og:url","og:image","og:image:alt","twitter:card","twitter:title","twitter:description","twitter:image"])assert.ok(html.includes('="'+field+'"'),p.route+" missing "+field);
  for(const marker of ['rel="icon"','rel="apple-touch-icon"','rel="manifest"'])assert.ok(html.includes(marker),p.route);
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);assert.ok(schema["@graph"].some(x=>x["@type"]==="WebPage"&&x.url===p.canonical));if(p.route!=="/")assert.ok(schema["@graph"].some(x=>x["@type"]==="BreadcrumbList"));
  if(p.indexable)assert.match(html,/content="index,follow,max-image-preview:large"/);
  assert.equal(html.includes('content="noindex,follow"'),!p.indexable,p.route);
  const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);assert.equal(new Set(ids).size,ids.length,p.route);
  for(const m of html.matchAll(/\b(?:href|src|srcset)="(\/[^"]*)"/g)){
   const url=new URL(m[1],map.origin);const dest=url.pathname.endsWith("/")?url.pathname.slice(1)+"index.html":url.pathname.slice(1);await fs.access(path.join(root,dest));
  }
 }
 for(const t of templates){assert.deepEqual(JSON.parse(await read("templates/"+t.id+"/manifest.json")),t);}
 const b=await read("builder/index.html");assert.match(b,/method="post"/);assert.match(b,/data-builder-controls disabled/);assert.match(b,/name="businessName"/);
 assert.ok(!indexed.some(u=>u.includes("/account/")||u.includes("/builder/")||u.includes("/search/")));
 const search=JSON.parse(await read("search-index.json")),manifest=JSON.parse(await read("ecosystem-manifest.json"));assert.deepEqual(search.map(x=>x.canonical),indexed);assert.deepEqual(manifest.routes.map(x=>x.url),indexed);assert.equal(search.length,30);
 await fs.access(path.join(root,"404.html"));
 console.log("Validated "+map.routes.length+" pages, canonical URLs, local links, manifests and indexing policy.");
}
await check();
