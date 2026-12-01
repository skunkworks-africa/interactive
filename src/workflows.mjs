const workflows={
  "estate-management": {
    "title": "Estate maintenance",
    "prompt": "Choose a fictional maintenance incident.",
    "options": [
      "Water leak",
      "Access gate",
      "Parking light"
    ],
    "stages": [
      "Review location",
      "Plan inspection",
      "Preview work order"
    ],
    "outcomes": [
      "Location highlighted",
      "Inspection planned",
      "Sample work order ready"
    ]
  },
  "hair-and-beauty": {
    "title": "Salon service journey",
    "prompt": "Choose a fictional service.",
    "options": [
      "Haircut",
      "Braiding",
      "Beauty consultation"
    ],
    "stages": [
      "Choose service",
      "Preview time slot",
      "Review booking"
    ],
    "outcomes": [
      "Service selected",
      "Sample time selected",
      "Booking preview ready"
    ]
  },
  "local-retail": {
    "title": "Local shop order",
    "prompt": "Choose a fictional product and quantity.",
    "options": [
      "Maize meal",
      "Cooking oil",
      "Bread"
    ],
    "stages": [
      "Choose product",
      "Review basket",
      "Preview collection"
    ],
    "outcomes": [
      "Product selected",
      "Sample basket ready",
      "Collection preview ready"
    ],
    "prices": [
      4200,
      3500,
      1800
    ]
  },
  "automotive": {
    "title": "Vehicle configuration",
    "prompt": "Choose an illustrative vehicle finish.",
    "options": [
      "Skunk blue",
      "Signal orange",
      "Graphite"
    ],
    "stages": [
      "Choose finish",
      "Inspect configuration",
      "Review enquiry"
    ],
    "outcomes": [
      "Finish selected",
      "Configuration reviewed",
      "Sample enquiry ready"
    ],
    "colours": [
      "#1e6bd0",
      "#f24208",
      "#15171a"
    ]
  },
  "property": {
    "title": "Property walkthrough",
    "prompt": "Choose a fictional room.",
    "options": [
      "Living area",
      "Bedroom",
      "Kitchen"
    ],
    "stages": [
      "Select room",
      "Inspect layout",
      "Review viewing"
    ],
    "outcomes": [
      "Room selected",
      "Layout reviewed",
      "Sample viewing request ready"
    ]
  },
  "logistics": {
    "title": "Shipment journey",
    "prompt": "Choose a fictional shipment.",
    "options": [
      "Shipment A",
      "Shipment B",
      "Shipment C"
    ],
    "stages": [
      "Review dispatch",
      "Preview transit",
      "Review clearance"
    ],
    "outcomes": [
      "Dispatch selected",
      "Transit preview ready",
      "Clearance preview ready"
    ]
  },
  "commodity-trading": {
    "title": "Commodity supply journey",
    "prompt": "Choose an illustrative commodity.",
    "options": [
      "Maize",
      "Copper",
      "Wheat"
    ],
    "stages": [
      "Review stock",
      "Preview route",
      "Review delivery"
    ],
    "outcomes": [
      "Sample stock selected",
      "Transport preview ready",
      "Delivery preview ready"
    ]
  },
  "healthcare": {
    "title": "Patient education pathway",
    "prompt": "Choose a fictional information topic; no diagnosis or patient data.",
    "options": [
      "Clinic orientation",
      "Appointment information",
      "Health education"
    ],
    "stages": [
      "Choose topic",
      "Explore information",
      "Review next step"
    ],
    "outcomes": [
      "Information selected",
      "Education preview ready",
      "Information reviewed"
    ]
  },
  "manufacturing": {
    "title": "Equipment inspection",
    "prompt": "Choose an illustrative production asset.",
    "options": [
      "Production line",
      "Storage unit",
      "Control station"
    ],
    "stages": [
      "Review equipment",
      "Preview inspection",
      "Review maintenance"
    ],
    "outcomes": [
      "Asset selected",
      "Inspection preview ready",
      "Sample maintenance plan ready"
    ]
  },
  "telecommunications": {
    "title": "Network service journey",
    "prompt": "Choose a fictional infrastructure asset.",
    "options": [
      "Access node",
      "Tower",
      "Distribution point"
    ],
    "stages": [
      "Review asset",
      "Preview coverage",
      "Review inspection"
    ],
    "outcomes": [
      "Asset selected",
      "Sample coverage reviewed",
      "Inspection preview ready"
    ]
  },
  "events-and-hospitality": {
    "title": "Venue planning",
    "prompt": "Choose an illustrative layout.",
    "options": [
      "Conference",
      "Reception",
      "Workshop"
    ],
    "stages": [
      "Choose layout",
      "Explore arrangement",
      "Review event enquiry"
    ],
    "outcomes": [
      "Layout selected",
      "Arrangement preview ready",
      "Sample event enquiry ready"
    ]
  },
  "education": {
    "title": "Equipment familiarisation",
    "prompt": "Choose a fictional training module.",
    "options": [
      "Equipment overview",
      "Operating procedure",
      "Safety review"
    ],
    "stages": [
      "Explore module",
      "Preview activity",
      "Review learning"
    ],
    "outcomes": [
      "Module selected",
      "Activity preview ready",
      "Sample learning review ready"
    ]
  }
};
function scenarioState(id,choice,quantity,step){
 const w=Object.hasOwn(workflows,id)?workflows[id]:null;
 if(!w||!Number.isInteger(choice)||choice<0||choice>=w.options.length||!Number.isInteger(step)||step<0||step>=w.stages.length||!Number.isInteger(quantity)||quantity<1||quantity>9)throw Error("Invalid sample workflow state");
 return {title:w.title,option:w.options[choice],stage:w.stages[step],outcome:w.outcomes[step],step,total:w.prices?w.prices[choice]*quantity:null,accent:w.colours?.[choice]??null};
}
function mountWorkflow(root,id,{onAccent=()=>{},enabled=true}={}){
 const el=root.querySelector("[data-workflow]");if(!el)return()=>{};
 const w=Object.hasOwn(workflows,id)?workflows[id]:null;el.replaceChildren();el.hidden=!w||!enabled;if(el.hidden)return()=>{};
 const node=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n;};
 const h=node("h3",w.title),intro=node("p",w.prompt),label=node("label","Sample option"),select=node("select");
 for(const [i,option] of w.options.entries()){const o=node("option",option);o.value=String(i);select.append(o);}label.append(select);
 const qLabel=node("label","Sample quantity"),qty=node("input");qty.type="number";qty.min="1";qty.max="9";qty.step="1";qty.value="1";qLabel.append(qty);qLabel.hidden=!w.prices;
 const status=node("p");status.setAttribute("role","status");status.dataset.workflowStatus="";
 const progress=node("progress");progress.max=w.stages.length;progress.setAttribute("aria-label","Sample workflow progress");
 const canvas=node("canvas");canvas.width=480;canvas.height=48;canvas.setAttribute("aria-hidden","true");canvas.className="workflow-canvas";
 const forward=node("button","Next step"),reset=node("button","Reset sample");forward.type=reset.type="button";forward.dataset.workflowNext="";reset.dataset.workflowReset="";
 const actions=node("div");actions.className="controls";actions.append(forward,reset);el.append(h,intro,label,qLabel,progress,canvas,status,actions);
 let step=0,quantity=1;const money=new Intl.NumberFormat("en-ZA",{style:"currency",currency:"ZAR"});
 const update=(applyAccent=false)=>{const state=scenarioState(id,Number(select.value),quantity,step);progress.value=step+1;status.textContent=state.stage+" · "+state.option+" · "+state.outcome+(state.total===null?"":" · Sample basket "+money.format(state.total/100));forward.disabled=step===w.stages.length-1;if(applyAccent&&state.accent)onAccent(state.accent);try{const ctx=canvas.getContext("2d");if(!ctx){canvas.hidden=true;return;}const cell=canvas.width/w.stages.length;ctx.clearRect(0,0,canvas.width,canvas.height);for(let i=0;i<w.stages.length;i++){ctx.fillStyle=i<=step?"#1e6bd0":"#d8dee8";ctx.fillRect(i*cell+5,10,cell-10,28);ctx.fillStyle=i<=step?"#ffffff":"#03033a";ctx.font="bold 16px sans-serif";ctx.textAlign="center";ctx.fillText(String(i+1),i*cell+cell/2,29);}}catch{canvas.hidden=true;}};
 const change=()=>{step=0;quantity=Math.max(1,Math.min(9,Math.trunc(Number(qty.value)||1)));qty.value=String(quantity);update(true);};
 const next=()=>{step=Math.min(step+1,w.stages.length-1);update();};const restart=()=>{step=0;quantity=1;select.value="0";qty.value="1";update(true);};
 select.addEventListener("change",change);qty.addEventListener("change",change);forward.addEventListener("click",next);reset.addEventListener("click",restart);update();
 return()=>{select.removeEventListener("change",change);qty.removeEventListener("change",change);forward.removeEventListener("click",next);reset.removeEventListener("click",restart);};
}
export {workflows,scenarioState,mountWorkflow};
