import assert from "node:assert/strict";
import fs from "node:fs/promises";
const host="interactive.skunkworks.africa",origin="https://"+host,key=process.env.INDEXNOW_KEY||"";
if(!key){console.log("IndexNow not configured; no submission made.");process.exit(0);}
assert.match(key,/^[A-Za-z0-9-]{8,128}$/);
const keyLocation=origin+"/"+key+".txt";
const ownership=await fetch(keyLocation,{redirect:"error",signal:AbortSignal.timeout(15000)});
assert.equal(ownership.status,200);assert.equal((await ownership.text()).trim(),key,"Published ownership key mismatch");
const records=JSON.parse(await fs.readFile("dist/search-index.json","utf8"));
const urlList=records.map(r=>{const u=new URL(r.canonical);assert.equal(u.origin,origin);assert.equal(u.search,"");assert.equal(u.hash,"");assert.ok(r.indexable);return u.href;});
assert.equal(new Set(urlList).size,urlList.length);assert.ok(urlList.length>0&&urlList.length<=10000);
const response=await fetch("https://api.indexnow.org/indexnow",{method:"POST",headers:{"Content-Type":"application/json; charset=utf-8"},body:JSON.stringify({host,key,keyLocation,urlList}),signal:AbortSignal.timeout(20000)});
assert.ok([200,202].includes(response.status),"IndexNow returned "+response.status);
console.log("IndexNow accepted the notification for "+urlList.length+" public URLs (HTTP "+response.status+"); this is not an indexing guarantee.");
