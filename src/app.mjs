import {templates} from "./catalog.mjs";
import {normalizeConfig} from "./config.mjs";
import {createViewer} from "./renderer.mjs";
function boot(){
 const all=[...document.querySelectorAll("[data-viewer]")];
 const templateFor=id=>templates.find(t=>t.id===id);
 const defaultConfig=t=>normalizeConfig({templateId:t.id,businessName:"Example "+t.name,accent:"#f24208",modules:t.modules},templates);
 const mount=(root,t,config)=>createViewer(root,t,config);
 for(const root of all){if(root.closest("[data-builder]"))continue;const t=templateFor(root.dataset.viewer);if(t)mount(root,t,defaultConfig(t));}
 const builder=document.querySelector("[data-builder]");if(!builder)return;
 const form=builder.querySelector("form"),viewer=builder.querySelector("[data-viewer]"),err=builder.querySelector("[data-error]"),select=form.elements.templateId,logo=builder.querySelector("[data-logo]");let cleanup=null,logoUrl=null;
 const requested=new URLSearchParams(location.search).get("template");if(templateFor(requested))select.value=requested;
 const update=()=>{try{const t=templateFor(select.value);const config=normalizeConfig({templateId:select.value,businessName:form.elements.businessName.value,accent:form.elements.accent.value,modules:[...form.querySelectorAll("[name=module]:checked")].map(e=>e.value)},templates);if(cleanup)cleanup();cleanup=mount(viewer,t,config);err.textContent="";viewer.hidden=false;builder.querySelector("[data-quote]").href="mailto:sales@skunkworks.africa?subject="+encodeURIComponent("Skunkworks Interactive – "+t.name+" enquiry");}catch(e){err.textContent=e.message;}};
 form.addEventListener("submit",e=>{e.preventDefault();update();});
 const removeLogo=()=>{if(logoUrl)URL.revokeObjectURL(logoUrl);logoUrl=null;logo.removeAttribute("src");logo.hidden=true;};
 form.elements.logo.addEventListener("change",()=>{removeLogo();const file=form.elements.logo.files[0];if(!file)return;if(!["image/png","image/jpeg","image/webp"].includes(file.type)||file.size>2*1024*1024){err.textContent="Choose a PNG, JPEG or WebP logo of up to 2 MB.";form.elements.logo.value="";return;}logoUrl=URL.createObjectURL(file);logo.onload=()=>{logo.hidden=false;};logo.onerror=()=>{removeLogo();form.elements.logo.value="";err.textContent="The selected image could not be opened.";};logo.src=logoUrl;});
 form.addEventListener("reset",()=>{removeLogo();setTimeout(update,0);});window.addEventListener("pagehide",e=>{if(!e.persisted){if(cleanup)cleanup();removeLogo();}});
 form.querySelector('[data-builder-controls]').disabled=false;
 update();
}
boot();
