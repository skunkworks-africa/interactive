import assert from "node:assert/strict";
import test from "node:test";
import {templates,solutions} from "../src/catalog.mjs";
import {validateTemplate,normalizeConfig} from "../src/config.mjs";
import {sceneGeometry} from "../src/renderer.mjs";
import {workflows,scenarioState} from "../src/workflows.mjs";
const config={templateId:"estate-management",businessName:"Example Business",accent:"#F24208",modules:["scene","directory","summary"]};
test("twelve versioned templates and eight solution mappings",()=>{assert.equal(templates.length,12);assert.equal(solutions.length,8);for(const t of templates)assert.equal(validateTemplate(t),t);for(const s of solutions)assert.ok(templates.some(t=>t.id===s[3]));});
test("configuration normalization and strict feature whitelist",()=>{assert.deepEqual(normalizeConfig({...config,businessName:" Example Business ",modules:["scene","scene"]},templates),{templateId:"estate-management",businessName:"Example Business",accent:"#f24208",modules:["scene"]});for(const input of [{templateId:"__proto__"},{businessName:""},{businessName:"x".repeat(81)},{businessName:"a\u0000b"},{accent:"url(javascript:evil)"},{modules:["unknown"]},{modules:[]}])assert.throws(()=>normalizeConfig({...config,...input},templates));});
test("reject malformed template coordinates and duplicate asset IDs",()=>{const t=structuredClone(templates[0]);t.assets[0].size=[0,1,2];assert.throws(()=>validateTemplate(t));const d=structuredClone(templates[0]);d.assets[1].id=d.assets[0].id;assert.throws(()=>validateTemplate(d));});
test("geometry finite, bounded, and responds to rotation and selection",()=>{for(const t of templates){const a=sceneGeometry(t.assets,t.assets[0].id,"#f24208",.3),b=sceneGeometry(t.assets,t.assets[1].id,"#f24208",.3),c=sceneGeometry(t.assets,t.assets[0].id,"#f24208",.6);assert.equal(a.length,t.assets.length*216);assert.ok([...a].every(Number.isFinite));assert.notDeepEqual(a,b);assert.notDeepEqual(a,c);}});

test("each industry has a bounded sample workflow and local-retail totals are exact",()=>{for(const t of templates){const w=workflows[t.id];assert.ok(w);assert.equal(w.stages.length,3);assert.equal(scenarioState(t.id,0,1,2).step,2);}assert.equal(scenarioState("local-retail",0,3,1).total,12600);assert.equal(scenarioState("automotive",1,1,0).accent,"#f24208");for(const args of [["__proto__",0,1,0],["local-retail",3,1,0],["local-retail",0,10,0],["local-retail",0,1,3]])assert.throws(()=>scenarioState(...args));});
