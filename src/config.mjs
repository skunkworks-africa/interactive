function validateTemplate(t){
 if(!t||!/^[-a-z0-9]{1,60}$/.test(t.id)||t.schemaVersion!=="1.0"||!/^\d+\.\d+\.\d+$/.test(t.version)||t.demoMode!==true)throw Error("Invalid template identity");
 for(const k of ["name","audience","hook"])if(typeof t[k]!=="string"||!t[k].trim())throw Error("Missing template field");
 if(t.rendering?.preferred!=="webgl"||t.rendering?.fallback!=="svg")throw Error("Unsupported renderer");
 if(!Array.isArray(t.modules)||t.modules.length!==3||new Set(t.modules).size!==3||!["scene","directory","summary"].every(m=>t.modules.includes(m)))throw Error("Invalid modules");
 if(!Array.isArray(t.assets)||t.assets.length<1||t.assets.length>12||new Set(t.assets.map(a=>a.id)).size!==t.assets.length)throw Error("Invalid asset list");
 for(const a of t.assets){
  if(!/^asset-\d+$/.test(a.id)||!["name","status","description"].every(k=>typeof a[k]==="string"&&a[k].length>0)||![a.x,a.z].every(n=>Number.isFinite(n)&&Math.abs(n)<=5)||!Array.isArray(a.size)||a.size.length!==3||!a.size.every(n=>Number.isFinite(n)&&n>=.5&&n<=4))throw Error("Invalid asset");
 }
 return t;
}
function normalizeConfig(input,registry){
 const t=registry.find(v=>v.id===input?.templateId);
 if(!t)throw Error("Choose a supported industry.");
 const name=String(input.businessName??"").normalize("NFC").trim();
 if(!name||Array.from(name).length>80||/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069]/u.test(name))throw Error("Enter a business name of 1–80 characters.");
 const accent=String(input.accent??"").toLowerCase();
 if(!/^#[0-9a-f]{6}$/.test(accent))throw Error("Choose a valid colour.");
 if(!Array.isArray(input.modules)||!input.modules.length||input.modules.some(m=>!t.modules.includes(m)))throw Error("Choose at least one available feature.");
 return {templateId:t.id,businessName:name,accent,modules:[...new Set(input.modules)]};
}
export {validateTemplate,normalizeConfig};
