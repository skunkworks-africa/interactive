import {mountWorkflow} from "./workflows.mjs";
function sceneGeometry(assets,selected,accent,yaw){
 const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const vertices=[],cs=Math.cos(yaw),sn=Math.sin(yaw),pitch=.56,cp=Math.cos(pitch),sp=Math.sin(pitch);
 const project=([x,y,z])=>{const u=x*cs-z*sn,v=x*sn+z*cs;return [u/8,(y*cp-v*sp-1.35)/5,(v*cp+y*sp)/12]};
 const faces=[[0,1,2,0,2,3],[4,7,6,4,6,5],[0,4,5,0,5,1],[3,2,6,3,6,7],[1,5,6,1,6,2],[0,3,7,0,7,4]];
 for(const a of assets){const [w,h,d]=a.size,x=a.x,z=a.z;const p=[[x-w/2,0,z-d/2],[x+w/2,0,z-d/2],[x+w/2,h,z-d/2],[x-w/2,h,z-d/2],[x-w/2,0,z+d/2],[x+w/2,0,z+d/2],[x+w/2,h,z+d/2],[x-w/2,h,z+d/2]];const colour=rgb(a.id===selected?accent:"#1e6bd0");faces.forEach((face,i)=>{const shade=[.76,.92,.62,1,.84,.68][i];for(const k of face)vertices.push(...project(p[k]),...colour.map(v=>v*shade));});}
 return new Float32Array(vertices);
}
function detailGeometry(template,selected,accent,yaw){
 const detail=[];
 const add=(id,x,z,size)=>detail.push({id,x,z,size});
 // Industry-specific low-poly context, kept within the existing orthographic scene bounds.
 switch(template.id){
 case "local-retail":case "hair-and-beauty":add("detail-1",-3.9,-2.8,[.7,.7,.7]);add("detail-2",-2.8,-2.8,[.7,1,.7]);add("detail-3",2.7,2.6,[.8,.5,.8]);break;
 case "automotive":case "logistics":case "commodity-trading":add("detail-1",-3,2.5,[2,.25,.8]);add("detail-2",0,2.6,[2,.25,.8]);add("detail-3",3,2.5,[2,.25,.8]);break;
 case "property":case "estate-management":case "events-and-hospitality":add("detail-1",-4,-2.7,[1,.7,1]);add("detail-2",4,-2.7,[1,.7,1]);add("detail-3",0,2.8,[2,.3,1]);break;
 case "telecommunications":add("detail-1",-4,-2,[.35,2.8,.35]);add("detail-2",4,-2,[.35,2.8,.35]);break;
 case "manufacturing":case "education":add("detail-1",-3,2.8,[2,.45,.6]);add("detail-2",0,2.8,[2,.45,.6]);add("detail-3",3,2.8,[2,.45,.6]);break;
 case "healthcare":add("detail-1",-4,2.8,[.65,.8,.65]);add("detail-2",4,2.8,[.65,.8,.65]);break;
 }
 return sceneGeometry([...template.assets,...detail],selected,accent,yaw);
}
function createViewer(root,template,config){
 const svg=root.querySelector("[data-scene-svg]"),canvas=root.querySelector("[data-scene-gl]"),mode=root.querySelector("[data-render-mode]"),details=root.querySelector("[data-asset-detail]"),list=root.querySelector("[data-asset-list]"),controls=root.querySelector("[data-rotate-controls]"),scene=root.querySelector("[data-scene]"),summary=root.querySelector("[data-summary]");
 let chosen=template.assets[0].id,yaw=-.55,gl=null,program=null,buffer=null,ready=false,disposed=false;
 let accent=config.accent;
 const motion=controls.querySelector("[data-motion]"),reduce=matchMedia("(prefers-reduced-motion: reduce)");let frame=0,last=0,running=false,elapsed=0;
 const stop=()=>{if(frame)cancelAnimationFrame(frame);frame=0;last=0;running=false;if(motion){motion.textContent="Play motion";motion.setAttribute("aria-pressed","false");}};
 const animate=time=>{if(!running||disposed||!ready||document.hidden||reduce.matches){stop();return;}const dt=last?Math.min(50,time-last):0;last=time;elapsed+=dt;yaw+=dt*.00032;drawGL();if(elapsed>=4200){stop();return;}if(running)frame=requestAnimationFrame(animate);};
 const play=()=>{if(!ready||!motion||reduce.matches||document.hidden)return;stop();running=true;elapsed=0;motion.textContent="Pause motion";motion.setAttribute("aria-pressed","true");frame=requestAnimationFrame(animate);};
 const toggle=()=>running?stop():play();motion?.addEventListener("click",toggle);const onPreference=()=>{stop();if(motion)motion.disabled=reduce.matches;};reduce.addEventListener("change",onPreference);document.addEventListener("visibilitychange",stop);if(motion)motion.disabled=reduce.matches;
 const ns="http://www.w3.org/2000/svg";
 const element=(tag,attrs)=>{const node=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,String(v));return node;};
 const fallback=()=>{stop();ready=false;canvas.hidden=true;svg.hidden=false;mode.textContent="2D schematic • works without WebGL";controls.hidden=true;};
 const drawSVG=()=>{svg.replaceChildren();const title=element("title",{});title.textContent=template.name+" sample schematic";svg.append(title,element("rect",{width:480,height:240,rx:8,fill:"#03033a"}));for(let x=0;x<=480;x+=24)svg.append(element("path",{d:"M"+x+" 0V240",stroke:"#d8dee8","stroke-opacity":".12"}));for(let y=0;y<=240;y+=24)svg.append(element("path",{d:"M0 "+y+"H480",stroke:"#d8dee8","stroke-opacity":".12"}));template.assets.forEach((a,i)=>{const x=240+a.x*48,y=116+a.z*31,w=a.size[0]*27,h=a.size[2]*23,active=a.id===chosen;svg.append(element("rect",{x:x-w/2,y:y-h/2,width:w,height:h,rx:4,fill:active?accent:"#1e6bd0",stroke:"#ffffff","stroke-width":active?4:1}));const label=element("text",{x,y:y+5,"text-anchor":"middle",fill:"#ffffff","font-size":16,"font-weight":700,stroke:"#03033a","stroke-width":3,"paint-order":"stroke"});label.textContent=String(i+1);svg.append(label);});};
 const shader=(type,src)=>{const s=gl.createShader(type);if(!s)throw Error("Shader unavailable");gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){gl.deleteShader(s);throw Error("Shader compilation failed");}return s;};
 const release=()=>{if(gl&&!gl.isContextLost()){if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);}buffer=null;program=null;ready=false;};
 const drawGL=()=>{if(!ready||!gl||gl.isContextLost())return;try{const size=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2);const width=Math.max(1,Math.round(size.width*dpr)),height=Math.max(1,Math.round(size.height*dpr));if(canvas.width!==width)canvas.width=width;if(canvas.height!==height)canvas.height=height;gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.012,.012,.227,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(program);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);const geometry=detailGeometry(template,chosen,accent,yaw);gl.bufferData(gl.ARRAY_BUFFER,geometry,gl.DYNAMIC_DRAW);const pos=gl.getAttribLocation(program,"p"),col=gl.getAttribLocation(program,"c");gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,24,0);gl.enableVertexAttribArray(col);gl.vertexAttribPointer(col,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,geometry.length/6);if(gl.getError()!==gl.NO_ERROR)throw Error("Draw failed");}catch{release();fallback();}};
 const initGL=()=>{if(disposed||!config.modules.includes("scene"))return;try{gl=canvas.getContext("webgl",{alpha:false,antialias:true,preserveDrawingBuffer:false});if(!gl||gl.isContextLost())throw Error("WebGL unavailable");release();const vs=shader(gl.VERTEX_SHADER,"attribute vec3 p; attribute vec3 c; varying vec3 colour; void main(){gl_Position=vec4(p,1.0);colour=c;}");let fs;try{fs=shader(gl.FRAGMENT_SHADER,"precision mediump float; varying vec3 colour; void main(){gl_FragColor=vec4(colour,1.0);}");program=gl.createProgram();if(!program)throw Error("Program unavailable");gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error("Program link failed");buffer=gl.createBuffer();if(!buffer)throw Error("Buffer unavailable");}finally{gl.deleteShader(vs);if(fs)gl.deleteShader(fs);}ready=true;canvas.hidden=false;svg.hidden=true;mode.textContent="Interactive WebGL • sample scene";controls.hidden=false;drawGL();}catch{release();fallback();}};
 const choose=id=>{const a=template.assets.find(v=>v.id===id);if(!a)return;chosen=id;for(const b of list.querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.asset===id));details.replaceChildren();const h=document.createElement("h3"),p=document.createElement("p"),q=document.createElement("p");h.textContent=a.name;p.textContent=a.status;q.textContent=a.description;details.append(h,p,q);drawSVG();drawGL();};
 list.replaceChildren();for(const [i,a] of template.assets.entries()){const b=document.createElement("button");b.type="button";b.dataset.asset=a.id;b.textContent=(i+1)+". "+a.name;b.addEventListener("click",()=>choose(a.id));list.append(b);}
 root.querySelector("[data-business]").textContent=config.businessName;
 summary.textContent=template.assets.length+" fictional assets • "+template.name;
 summary.hidden=!config.modules.includes("summary");
 scene.hidden=!config.modules.includes("scene");
 root.querySelector("[data-directory]").hidden=!config.modules.includes("directory")&&!config.modules.includes("scene");
 const lost=e=>{e.preventDefault();program=null;buffer=null;fallback();};
 canvas.addEventListener("webglcontextlost",lost);canvas.addEventListener("webglcontextrestored",initGL);
 const rotate=e=>{const b=e.target.closest("button[data-angle]");if(b){stop();yaw+=Number(b.dataset.angle);drawGL();}};controls.addEventListener("click",rotate);
 const resize=()=>drawGL();window.addEventListener("resize",resize);
 fallback();choose(chosen);initGL();const cleanupWorkflow=mountWorkflow(root,template.id,{enabled:config.modules.includes("directory"),onAccent:value=>{accent=value;drawSVG();drawGL();}});if(ready&&motion&&!reduce.matches)play();
 return ()=>{disposed=true;cleanupWorkflow();stop();motion?.removeEventListener("click",toggle);reduce.removeEventListener("change",onPreference);document.removeEventListener("visibilitychange",stop);window.removeEventListener("resize",resize);canvas.removeEventListener("webglcontextlost",lost);canvas.removeEventListener("webglcontextrestored",initGL);controls.removeEventListener("click",rotate);release();};
}
export {sceneGeometry,createViewer};
