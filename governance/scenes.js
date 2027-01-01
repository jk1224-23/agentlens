function renderStep(n){
  if(n===activeStep)return;
  activeStep=n;
  killTimers();
  syncC();

  const setupSVG=(sel)=>sel.attr('viewBox','-14 -14 588 588').attr('preserveAspectRatio','xMidYMid meet');
  if(n<=2){const svg=d3.select('#scene');svg.selectAll('*').remove();setupSVG(svg);setupDefs(svg);renderScene(svg,560,560,{nodes:[{id:'policy',type:'rect',x:0.2,y:0.5,w:110,h:38,label:'Policy',color:'blue',delay:0},{id:'identity',type:'rect',x:0.5,y:0.5,w:80,h:30,label:'Identity',color:'green',delay:150},{id:'audit',type:'rect',x:0.8,y:0.5,w:80,h:30,label:'Audit',color:'orange',delay:300}],edges:[],labels:[{text:'Governance Pillars',x:0.5,y:0.1,size:14}]});}
  else if(n<=5){const svg=d3.select('#scene');svg.selectAll('*').remove();setupSVG(svg);setupDefs(svg);renderScene(svg,560,560,{nodes:[{id:'rbac',type:'diamond',x:0.3,y:0.5,s:50,label:'RBAC',color:'blue',delay:0},{id:'abac',type:'diamond',x:0.5,y:0.5,s:35,label:'ABAC',color:'green',delay:150},{id:'rebac',type:'diamond',x:0.7,y:0.5,s:35,label:'ReBAC',color:'orange',delay:300}]});}
  else if(n<=8){const svg=d3.select('#scene');svg.selectAll('*').remove();setupSVG(svg);setupDefs(svg);renderScene(svg,560,560,{nodes:[{id:'gdpr',type:'rect',x:0.15,y:0.3,w:110,h:36,label:'GDPR',color:'blue',delay:0},{id:'hipaa',type:'rect',x:0.4,y:0.3,w:80,h:28,label:'HIPAA',color:'green',delay:150},{id:'soc2',type:'rect',x:0.65,y:0.3,w:80,h:28,label:'SOC2',color:'orange',delay:300}]});}
  else if(n<=11){const svg=d3.select('#scene');svg.selectAll('*').remove();setupSVG(svg);setupDefs(svg);renderScene(svg,560,560,{nodes:[{id:'low',type:'circle',x:0.2,y:0.5,r:45,label:'Low',color:'green',delay:0},{id:'med',type:'circle',x:0.5,y:0.5,r:35,label:'Med',color:'orange',delay:150},{id:'high',type:'circle',x:0.8,y:0.5,r:40,label:'High',color:'red',delay:300}],labels:[{text:'Risk Tiers',x:0.5,y:0.1,size:13}]});}
  else{const svg=d3.select('#scene');svg.selectAll('*').remove();setupSVG(svg);setupDefs(svg);renderScene(svg,560,560,{nodes:[{id:'g1',type:'rect',x:0.25,y:0.4,w:110,h:34,label:'Structure',color:'blue',delay:0},{id:'g2',type:'rect',x:0.75,y:0.4,w:75,h:26,label:'Training',color:'green',delay:150}],labels:[{text:'Org Governance',x:0.5,y:0.1,size:13}]});}
}

const scenes = Array.from({length:15},(_,i)=>()=>{activeStep=-1;renderStep(i)});
