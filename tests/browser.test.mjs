import assert from "node:assert/strict";
import {chromium} from "playwright";
const origin=process.env.INTERACTIVE_TEST_ORIGIN||"http://127.0.0.1:4173";
const browser=await chromium.launch({headless:true,args:["--use-angle=swiftshader","--enable-unsafe-swiftshader"]});
try{
 for(const width of [320,390,1440]){
  for(const colorScheme of ["light","dark"]){
   const p=await browser.newPage({viewport:{width,height:850},colorScheme});const errors=[];p.on("pageerror",e=>errors.push(e.message));
   await p.goto(origin+"/",{waitUntil:"networkidle"});
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"No horizontal overflow: "+width+" "+colorScheme);
   await p.locator("[data-asset-list] button").nth(1).click();assert.match(await p.locator("[data-asset-detail]").textContent(),/Access gate/);
   await p.goto(origin+"/builder/?template=hair-and-beauty",{waitUntil:"networkidle"});
   assert.equal(await p.locator("#industry").inputValue(),"hair-and-beauty");
   await p.locator("#business-name").fill("Example <script>");await p.getByRole("button",{name:"Generate experience"}).click();
   assert.equal(await p.locator("[data-business]").textContent(),"Example <script>");
   assert.ok(await p.locator("[data-asset-detail]").textContent().then(s=>s.includes("Styling station")));
   await p.locator("#industry").selectOption("logistics");await p.getByRole("button",{name:"Generate experience"}).click();
   assert.match(await p.locator("[data-asset-detail]").textContent(),/Dispatch bay/);
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),"Builder overflow");
   assert.deepEqual(errors,[]);await p.close();
  }
 }
 const searchPage=await browser.newPage();await searchPage.goto(origin+"/search/?q=spaza",{waitUntil:"networkidle"});assert.ok(await searchPage.locator("[data-search-list] li:not([hidden])").count()>0);assert.match(await searchPage.locator("[data-search-list] li:not([hidden])").first().textContent(),/retail/i);await searchPage.locator("#site-search").fill("zzzz-no-matches");assert.equal(await searchPage.locator("[data-search-list] li:not([hidden])").count(),0);await searchPage.close();
 const p=await browser.newPage({reducedMotion:"reduce"});
 await p.goto(origin+"/industries/estate-management/",{waitUntil:"networkidle"});
 assert.match(await p.locator("[data-render-mode]").textContent(),/WebGL/,"Software WebGL must render");assert.ok(await p.locator("[data-motion]").isDisabled());assert.ok(await p.getByRole("navigation",{name:"Breadcrumb"}).getByRole("link",{name:"Industries"}).isVisible());
 const supported=await p.evaluate(()=>{const c=document.querySelector("[data-scene-gl]"),gl=c.getContext("webgl"),ext=gl.getExtension("WEBGL_lose_context");if(!ext)return false;window.testLoss=ext;return true;});
 assert.ok(supported,"Context-loss extension required for this regression");
 await p.locator("[data-asset-list] button").nth(1).click();await p.evaluate(()=>window.testLoss.loseContext());
 await p.waitForFunction(()=>document.querySelector("[data-render-mode]").textContent.startsWith("2D schematic"));
 assert.equal(await p.locator("[data-scene-svg]").isVisible(),true);assert.match(await p.locator("[data-asset-detail]").textContent(),/Access gate/);
 await p.locator("[data-asset-list] button").nth(2).click();await p.evaluate(()=>window.testLoss.restoreContext());
 await p.waitForFunction(()=>document.querySelector("[data-render-mode]").textContent.startsWith("Interactive WebGL"));
 assert.match(await p.locator("[data-asset-detail]").textContent(),/Parking lighting/);await p.close();
 const animated=await browser.newPage({reducedMotion:"no-preference"});await animated.goto(origin+"/industries/local-retail/",{waitUntil:"networkidle"});const motionButton=animated.locator("[data-motion]");await motionButton.waitFor({state:"visible"});if(await motionButton.getAttribute("aria-pressed")==="true")await motionButton.click();await motionButton.click();assert.equal(await motionButton.getAttribute("aria-pressed"),"true");await motionButton.click();assert.equal(await motionButton.getAttribute("aria-pressed"),"false");await animated.close();
 const fallback=await browser.newPage();await fallback.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==="webgl"?null:original.call(this,type,...args);};});
 await fallback.goto(origin+"/industries/logistics/",{waitUntil:"networkidle"});assert.equal(await fallback.locator("[data-scene-svg]").isVisible(),true);await fallback.locator("[data-asset-list] button").nth(1).click();assert.match(await fallback.locator("[data-asset-detail]").textContent(),/Transit vehicle/);await fallback.close();
 const sample=await browser.newPage({reducedMotion:"reduce"});await sample.goto(origin+"/industries/local-retail/",{waitUntil:"networkidle"});const wf=sample.locator("[data-workflow]");await wf.locator("input[type=number]").fill("3");await wf.locator("input[type=number]").dispatchEvent("change");await wf.locator("[data-workflow-next]").click();assert.match(await wf.locator("[data-workflow-status]").textContent(),/Sample basket/);assert.equal(await wf.locator("progress").getAttribute("value"),"2");await wf.locator("[data-workflow-reset]").click();assert.equal(await wf.locator("progress").getAttribute("value"),"1");await sample.locator("[data-theme-choice]").selectOption("dark");assert.equal(await sample.locator("html").getAttribute("data-theme"),"dark");await sample.reload();assert.equal(await sample.locator("html").getAttribute("data-theme"),"dark");await sample.close();
 // The workflow reset must restore both the selected finish and the rendered scene.
 for(const disableGL of [false,true]){
  const automotive=await browser.newPage({reducedMotion:"reduce"});
  if(disableGL)await automotive.addInitScript(()=>{const original=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(type,...args){return type==="webgl"?null:original.call(this,type,...args);};});
  await automotive.goto(origin+"/industries/automotive/",{waitUntil:"networkidle"});
  const workflow=automotive.locator("[data-workflow]"),selected=automotive.locator('[data-scene-svg] rect[stroke-width="4"]');
  await workflow.locator("select").selectOption("2");
  assert.match(await workflow.locator("[data-workflow-status]").textContent(),/Graphite/);
  assert.equal(await selected.getAttribute("fill"),"#15171a");
  await workflow.locator("[data-workflow-reset]").click();
  assert.equal(await workflow.locator("select").inputValue(),"0");
  assert.match(await workflow.locator("[data-workflow-status]").textContent(),/Skunk blue/);
  assert.equal(await selected.getAttribute("fill"),"#1e6bd0","Reset must restore the scene accent");
  await automotive.close();
 }
 const nojs=await browser.newPage({javaScriptEnabled:false});await nojs.goto(origin+"/builder/");assert.equal(await nojs.locator("[data-scene-svg]").isVisible(),true);assert.equal(await nojs.locator("#business-name").isDisabled(),true);await nojs.close();
 console.log("Responsive, theme, builder, WebGL loss/restoration, fallback and no-JavaScript checks passed.");
}finally{await browser.close();}
