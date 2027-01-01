// Original Orchestration scenes, AgentLens 9c20d3a0. See LICENSE.
function s0(svg,w,h){
  const cx=w/2,cy=h/2,R=min(w,h)*0.32;
  function min(a,b){return a<b?a:b;}
  const nodes=[
    {label:'Observe',color:C.green,angle:-90},
    {label:'Reason',color:C.blue,angle:30},
    {label:'Act',color:C.orange,angle:150},
  ];
  // draw ring arcs
  nodes.forEach((n,i)=>{
    const rad=n.angle*Math.PI/180;
    n.x=cx+R*Math.cos(rad);
    n.y=cy+R*Math.sin(rad);
  });
  // central agent
  hexN(svg,cx,cy,38,C.purple,'Agent',null,0);
  lbl(svg,cx,cy+58,'thinks • acts • observes',C.dim,12,200);

  nodes.forEach((n,i)=>{
    hexN(svg,n.x,n.y,32,n.color,n.label,null,i*150+100);
    // edge from center
    const dx=n.x-cx,dy=n.y-cy,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    edgeLine(svg,cx+38*nx,cy+38*ny,n.x-32*nx,n.y-32*ny,n.color,'arrowBlue',null,i*150+300);
  });

  // arrows between observe→reason→act→observe
  const pairs=[[0,1],[1,2],[2,0]];
  pairs.forEach(([a,b],i)=>{
    const na=nodes[a],nb=nodes[b];
    const dx=nb.x-na.x,dy=nb.y-na.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    edgeLine(svg,na.x+33*nx,na.y+33*ny,nb.x-33*nx,nb.y-33*ny,C.dim,'arrowDim','4,3',i*200+500);
  });

  // animated packet going observe→reason→act→observe
  function loopPkt(){
    const seq=[[0,1],[1,2],[2,0]];
    seq.forEach(([a,b],i)=>{
      const na=nodes[a],nb=nodes[b];
      const t=setTimeout(()=>{pkt(svg,na.x,na.y,nb.x,nb.y,C.yellow,600,0,5,false);},i*700+1200);
      timers.push(t);
    });
    const loop=setTimeout(loopPkt,seq.length*700+1200);
    timers.push(loop);
  }
  loopPkt();

  // step counter
  let step=0;
  const stepLbl=svg.append('text').attr('x',cx).attr('y',cy+h*0.42)
    .attr('text-anchor','middle').attr('fill',C.dim).attr('font-size',11)
    .attr('font-family','Courier New').text('step 0');
  const id=setInterval(()=>{
    step++;
    stepLbl.text(`step ${step}`);
  },2100);
  timers.push(id);

  lbl(svg,cx,cy-R-50,'ReAct: Reason + Act',C.blue,15,100);
}

// ── SCENE 1: Agent Anatomy ─────────────────────────────────────────────────
function s1(svg,w,h){
  const cx=w/2,cy=h/2;
  // central LLM
  hexN(svg,cx,cy,50,C.purple,'LLM','Model',0);

  const parts=[
    {label:'Memory',sub:'context / vector DB',color:C.green,x:cx-160,y:cy-80},
    {label:'Tools',sub:'functions / APIs',color:C.orange,x:cx+160,y:cy-80},
    {label:'Instructions',sub:'system prompt',color:C.blue,x:cx-160,y:cy+90},
    {label:'Output',sub:'text / tool calls',color:C.yellow,x:cx+160,y:cy+90},
  ];

  parts.forEach((p2,i)=>{
    const boxW=140;// Expanded from 120 to fit longer sublabels
    rectN(svg,p2.x,p2.y,boxW,48,p2.color,p2.label,p2.sub,i*150+200);
    const dx=cx-p2.x,dy=cy-p2.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    edgeLine(svg,p2.x+70*nx,p2.y+70*ny,cx-52*nx,cy-52*ny,p2.color,null,'3,3',i*150+400);
  });

  lbl(svg,cx,40,'The Four Components of an Agent',C.text,15,100);

  // pulse on central node
  const pulse=svg.append('circle').attr('cx',cx).attr('cy',cy).attr('r',50)
    .attr('fill','none').attr('stroke',C.purple).attr('stroke-width',0.7).style('opacity',.6);
  function doPulse(){
    pulse.attr('r',50).style('opacity',.6)
      .transition().duration(1200).attr('r',90).style('opacity',0)
      .on('end',()=>{const t=setTimeout(doPulse,300);timers.push(t);});
  }
  doPulse();
}

// ── SCENE 2: Tool Use ──────────────────────────────────────────────────────
function s2(svg,w,h){
  const cx=w/2,cy=h/2;
  // Agent on left
  hexN(svg,cx-160,cy,50,C.blue,'Agent',null,0);
  // Runtime middle
  rectN(svg,cx,cy,110,50,C.dim,'Runtime',null,200);
  // Tool on right
  hexN(svg,cx+170,cy,50,C.orange,'Tool',null,400);

  lbl(svg,cx,cy-110,'Tool Call Lifecycle',C.text,15,0);

  // labels
  const flowLabels=[
    {x:cx-75,y:cy-25,text:'① tool call JSON',color:C.blue},
    {x:cx+82,y:cy-25,text:'② execute',color:C.orange},
    {x:cx+82,y:cy+35,text:'③ result',color:C.green},
    {x:cx-75,y:cy+35,text:'④ continue',color:C.blue},
  ];
  flowLabels.forEach((fl,i)=>{
    lbl(svg,fl.x,fl.y,fl.text,fl.color,11,i*200+600);
  });

  // animated packets
  function cycle(){
    pkt(svg,cx-120,cy,cx-50,cy,C.blue,500,0,5,false);
    const t1=setTimeout(()=>pkt(svg,cx+50,cy,cx+128,cy,C.orange,500,0,5,false),600);
    const t2=setTimeout(()=>pkt(svg,cx+128,cy,cx+50,cy,C.green,500,0,5,false),1300);
    const t3=setTimeout(()=>pkt(svg,cx-50,cy,cx-120,cy,C.blue,500,0,5,false),2000);
    const t4=setTimeout(cycle,3000);
    timers.push(t1,t2,t3,t4);
  }
  cycle();

  // top and bottom arrows
  edgeLine(svg,cx-118,cy-8,cx-50,cy-8,C.blue,'arrowBlue',null,800);
  edgeLine(svg,cx+50,cy-8,cx+128,cy-8,C.orange,'arrowOrange',null,900);
  edgeLine(svg,cx+128,cy+8,cx+50,cy+8,C.green,'arrowGreen',null,1000);
  edgeLine(svg,cx-50,cy+8,cx-118,cy+8,C.blue,'arrowBlue',null,1100);
}

// ── SCENE 3: Why Multi-Agent ───────────────────────────────────────────────
function s3(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,45,'Single Agent vs. Multi-Agent',C.text,15,0);

  // Single agent side (left)
  lbl(svg,cx/2,85,'Single Agent',C.dim,11,100);
  const sa=hexN(svg,cx/2,cy-30,55,C.red,'Agent',null,200);
  // context bar filling up
  const barW=100,barX=cx/2-50,barY=cy+45;
  svg.append('rect').attr('x',barX).attr('y',barY).attr('width',barW).attr('height',12)
    .attr('rx',3).attr('fill',C.border).style('opacity',0)
    .transition().delay(400).duration(300).style('opacity',1);
  const fill=svg.append('rect').attr('x',barX).attr('y',barY).attr('width',0).attr('height',12)
    .attr('rx',3).attr('fill',C.red).style('opacity',0)
    .transition().delay(400).duration(300).style('opacity',1);
  fill.transition().delay(800).duration(2000).attr('width',barW);
  lbl(svg,cx/2,barY+24,'context fills up',C.dim,11,400);

  // Multi-agent side (right)
  const rx=cx+cx/2;
  lbl(svg,rx,85,'Multi-Agent',C.dim,11,300);
  hexN(svg,rx,cy-80,30,C.purple,'Orch',null,500);
  [[rx-80,cy+20,'Spec A',C.blue],[rx,cy+20,'Spec B',C.green],[rx+80,cy+20,'Spec C',C.orange]]
    .forEach(([x,y,t,c],i)=>{
      hexN(svg,x,y,28,c,t,null,600+i*100);
      edgeLine(svg,rx,cy-50,x,y-28,c,'arrowBlue',null,800+i*100);
      pkt(svg,rx,cy-50,x,y-28,c,600,1000+i*300);
    });
  lbl(svg,rx,cy+80,'parallel, specialized',C.dim,11,900);

  // divider
  svg.append('line').attr('x1',cx).attr('y1',70).attr('x2',cx).attr('y2',h-60)
    .attr('stroke',C.border).attr('stroke-width',0.9).attr('stroke-dasharray','4,3').style('opacity',0)
    .transition().delay(200).duration(400).style('opacity',1);
}

// ── SCENE 4: A2A ───────────────────────────────────────────────────────────
function s4(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,45,'Agent-to-Agent Communication',C.text,15,0);

  // Orchestrator
  hexN(svg,cx,cy-120,45,C.purple,'Orchestrator',null,100);
  // Sub-agents
  const subs=[
    {x:cx-160,y:cy+20,label:'Research',color:C.blue},
    {x:cx,y:cy+20,label:'Writer',color:C.green},
    {x:cx+160,y:cy+20,label:'Reviewer',color:C.orange},
  ];
  subs.forEach((s2,i)=>{
    hexN(svg,s2.x,s2.y,38,s2.color,s2.label,null,200+i*150);
    edgeLine(svg,cx,cy-75,s2.x,s2.y-38,s2.color,'arrowBlue',null,400+i*150);
  });

  // Message labels
  lbl(svg,cx-80,cy-50,'delegate()',C.blue,11,700);
  lbl(svg,cx+80,cy-50,'result',C.green,11,800);

  // animated message passing
  function flow(){
    subs.forEach((s2,i)=>{
      const t1=setTimeout(()=>pkt(svg,cx,cy-75,s2.x,s2.y-38,s2.color,600,0,5,false),i*700);
      const t2=setTimeout(()=>pkt(svg,s2.x,s2.y-38,cx,cy-75,C.green,600,0,5,false),i*700+900);
      timers.push(t1,t2);
    });
    const t=setTimeout(flow,subs.length*700+1500);
    timers.push(t);
  }
  flow();

  // "as-tool" label
  rectN(svg,cx,cy+120,200,30,C.dim,'agent-as-tool pattern',null,1000);
}

// ── SCENE 5: Orchestrator-Worker (animated) ────────────────────────────────
function s5(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,45,'P02: Orchestrator-Worker',C.blue,14,0);

  rectN(svg,cx,cy-130,160,50,C.blue,'Orchestrator',null,100);
  const workers=[
    {x:cx-160,y:cy+20,label:'Worker A',color:C.green},
    {x:cx,y:cy+20,label:'Worker B',color:C.green},
    {x:cx+160,y:cy+20,label:'Worker C',color:C.green},
  ];
  workers.forEach((w2,i)=>{
    rectN(svg,w2.x,w2.y,130,48,w2.color,w2.label,null,200+i*150);
    edgeLine(svg,cx,cy-108,w2.x,w2.y-20,C.dim,'arrowDim',null,400+i*100);
  });

  // task assignment packets
  function assign(){
    workers.forEach((w2,i)=>{
      const t=setTimeout(()=>{
        pkt(svg,cx,cy-108,w2.x,w2.y-20,C.blue,500,0,5,false);
      },i*600+300);
      timers.push(t);
    });
    workers.forEach((w2,i)=>{
      const t=setTimeout(()=>{
        pkt(svg,w2.x,w2.y-20,cx,cy-108,C.green,500,0,5,false);
      },i*600+1000);
      timers.push(t);
    });
    const t=setTimeout(assign,workers.length*600+1800);
    timers.push(t);
  }
  assign();

  // result merge arrow
  edgeLine(svg,cx,cy-108,cx,cy-168,C.yellow,'arrowYellow',null,600);
  rectN(svg,cx,cy-185,140,36,C.yellow,'Final Result',null,700);
}

// ── SCENE 6: Pipeline ─────────────────────────────────────────────────────
function s6(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,45,'P03: Sequential Pipeline',C.green,14,0);

  const stages=[
    {x:cx-200,label:'Research',color:C.blue},
    {x:cx-67,label:'Drafting',color:C.green},
    {x:cx+67,label:'Review',color:C.purple},
    {x:cx+200,label:'Publish',color:C.orange},
  ];

  stages.forEach((s2,i)=>{
    rectN(svg,s2.x,cy,120,56,s2.color,s2.label,null,i*200+100);
    if(i>0){
      const prev=stages[i-1];
      edgeLine(svg,prev.x+50,cy,s2.x-50,cy,C.dim,'arrowDim',null,i*200+300);
    }
  });

  // animated packet flowing through pipeline
  function flowThrough(){
    stages.forEach((s2,i)=>{
      const prev=i===0?{x:stages[0].x-80}:stages[i-1];
      const t=setTimeout(()=>{
        pkt(svg,prev.x+(i===0?0:50),cy,s2.x+(i===stages.length-1?80:0),cy,s2.color,600,0,6,false);
      },i*700+500);
      timers.push(t);
    });
    const t=setTimeout(flowThrough,stages.length*700+1000);
    timers.push(t);
  }
  flowThrough();

  // input/output labels
  lbl(svg,cx-200,cy+60,'Input',C.dim,12,100);
  lbl(svg,cx+200,cy+60,'Output',C.dim,12,300);

  // data transformation indicator
  svg.append('text').attr('x',cx).attr('y',cy+100).attr('text-anchor','middle')
    .attr('fill',C.dim).attr('font-size',11).attr('font-family','Georgia,serif')
    .style('opacity',0).text('each stage transforms & passes forward')
    .transition().delay(800).duration(400).style('opacity',1);
}

// ── SCENE 7: Parallel Fan-out ──────────────────────────────────────────────
function s7(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'P04: Parallel Fan-out / Fan-in',C.orange,14,0);

  rectN(svg,cx,cy-150,140,48,C.blue,'Dispatcher',null,100);

  const agents=[
    {x:cx-170,y:cy,label:'Agent 1'},
    {x:cx,y:cy,label:'Agent 2'},
    {x:cx+170,y:cy,label:'Agent 3'},
  ];
  agents.forEach((a,i)=>{
    rectN(svg,a.x,a.y,120,48,C.orange,a.label,null,200+i*150);
    edgeLine(svg,cx,cy-130,a.x,a.y-20,C.dim,'arrowDim',null,400+i*100);
  });

  rectN(svg,cx,cy+140,130,48,C.green,'Reducer',null,700);
  agents.forEach((a,i)=>{
    edgeLine(svg,a.x,a.y+20,cx,cy+120,C.dim,'arrowDim',null,700+i*100);
  });

  // simultaneous fan-out packets
  function fanOut(){
    agents.forEach((a,i)=>{
      const t=setTimeout(()=>pkt(svg,cx,cy-130,a.x,a.y-20,C.blue,500,0,5,false),200);
      timers.push(t);
    });
    const t1=setTimeout(()=>{
      agents.forEach((a)=>{
        pkt(svg,a.x,a.y+20,cx,cy+120,C.green,500,0,5,false);
      });
    },1200);
    const t2=setTimeout(fanOut,2500);
    timers.push(t1,t2);
  }
  fanOut();

  lbl(svg,cx-200,cy-55,'parallel',C.dim,11,600);
  lbl(svg,cx+170,cy-55,'parallel',C.dim,11,600);
  lbl(svg,cx,cy+90,'merge',C.dim,11,700);
}

// ── SCENE 8: Hierarchical ─────────────────────────────────────────────────
function s8(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'P05: Hierarchical Multi-Agent',C.purple,14,0);

  // Tier 1
  hexN(svg,cx,cy-160,45,C.purple,'Strategic',null,100);
  // Tier 2
  const managers=[
    {x:cx-150,y:cy-40,color:C.blue,label:'Mgr A'},
    {x:cx+150,y:cy-40,color:C.blue,label:'Mgr B'},
  ];
  managers.forEach((m,i)=>{
    hexN(svg,m.x,m.y,42,m.color,m.label,null,200+i*150);
    edgeLine(svg,cx,cy-115,m.x,m.y-42,C.dim,'arrowDim',null,400+i*100);
  });
  // Tier 3
  const workers=[
    {x:cx-210,y:cy+80,mgr:0},{x:cx-100,y:cy+80,mgr:0},
    {x:cx+100,y:cy+80,mgr:1},{x:cx+210,y:cy+80,mgr:1},
  ];
  workers.forEach((wk,i)=>{
    hexN(svg,wk.x,wk.y,32,C.green,'W'+(i+1),null,500+i*100);
    const m=managers[wk.mgr];
    edgeLine(svg,m.x,m.y+42,wk.x,wk.y-32,C.dim,'arrowDim',null,600+i*80);
  });

  // Task flowing down
  function taskFlow(){
    const t1=setTimeout(()=>pkt(svg,cx,cy-115,managers[0].x,managers[0].y-35,C.purple,500,0,5,false),200);
    const t2=setTimeout(()=>pkt(svg,cx,cy-115,managers[1].x,managers[1].y-35,C.purple,500,0,5,false),200);
    const t3=setTimeout(()=>{
      workers.slice(0,2).forEach(wk=>pkt(svg,managers[0].x,managers[0].y+35,wk.x,wk.y-25,C.blue,500,0,4,false));
    },900);
    const t4=setTimeout(()=>{
      workers.slice(2).forEach(wk=>pkt(svg,managers[1].x,managers[1].y+35,wk.x,wk.y-25,C.blue,500,0,4,false));
    },900);
    // results flowing up
    const t5=setTimeout(()=>{
      workers.forEach((wk,i)=>{
        const m=managers[wk.mgr];
        pkt(svg,wk.x,wk.y-25,m.x,m.y+35,C.green,500,0,4,false);
      });
    },1700);
    const t6=setTimeout(()=>{
      managers.forEach(m=>pkt(svg,m.x,m.y-35,cx,cy-115,C.green,500,0,5,false));
    },2400);
    const t7=setTimeout(taskFlow,3500);
    timers.push(t1,t2,t3,t4,t5,t6,t7);
  }
  taskFlow();

  lbl(svg,cx,cy+130,'tasks cascade down · results bubble up',C.dim,12,800);
}

// ── SCENE 9: Plan-and-Execute ──────────────────────────────────────────────
function s9(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'P06: Plan-and-Execute',C.yellow,14,0);

  // Planner
  hexN(svg,cx-170,cy,50,C.yellow,'Planner',null,100);

  // Plan steps
  const steps=['Step 1','Step 2','Step 3','Step 4'];
  const planY=[cy-90,cy-30,cy+30,cy+90];
  steps.forEach((s2,i)=>{
    rectN(svg,cx,planY[i],120,36,C.orange,s2,null,200+i*120);
  });

  // Executor
  hexN(svg,cx+170,cy,50,C.green,'Executor',null,600);

  // arrows
  edgeLine(svg,cx-120,cy,cx-50,cy-90,C.yellow,'arrowYellow',null,700);
  steps.forEach((s2,i)=>{
    edgeLine(svg,cx+50,planY[i],cx+120,cy,C.green,'arrowGreen',null,750+i*80);
  });

  // animated execution
  function execFlow(){
    steps.forEach((s2,i)=>{
      const t=setTimeout(()=>{
        pkt(svg,cx+50,planY[i],cx+120,cy,C.orange,500,0,5,false);
      },i*600+500);
      timers.push(t);
    });
    const t=setTimeout(execFlow,steps.length*600+1500);
    timers.push(t);
  }
  execFlow();

  lbl(svg,cx,cy+150,'plan once · execute sequentially',C.dim,12,800);
}

// ── SCENE 10: Reflection ──────────────────────────────────────────────────
function s10(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'P07: Reflection / Self-Critique',C.red,14,0);

  hexN(svg,cx-130,cy,44,C.blue,'Generator',null,100);
  hexN(svg,cx+130,cy,44,C.red,'Critic',null,200);

  // draft output box
  rectN(svg,cx,cy-110,120,36,C.dim,'Draft Output',null,400);

  edgeLine(svg,cx-86,cy-12,cx-60,cy-92,C.blue,'arrowBlue',null,500);
  edgeLine(svg,cx+60,cy-92,cx+86,cy-12,C.red,'arrowRed',null,600);

  // revision loop arrow
  svg.append('path').attr('d',`M ${cx+130} ${cy+44} Q ${cx+130} ${cy+130} ${cx} ${cy+130} Q ${cx-130} ${cy+130} ${cx-130} ${cy+44}`)
    .attr('fill','none').attr('stroke',C.dim).attr('stroke-width',1.0)
    .attr('stroke-dasharray','4,3').attr('marker-end','url(#arrowDim)').style('opacity',0)
    .transition().delay(700).duration(400).style('opacity',1);

  lbl(svg,cx,cy+155,'revise if not good enough',C.dim,12,800);

  // critique labels
  lbl(svg,cx,cy-135,'Draft v1 → v2 → v3…',C.dim,11,500);

  // animated critique cycle
  let version=1;
  const verLbl=svg.append('text').attr('x',cx).attr('y',cy-88).attr('text-anchor','middle')
    .attr('fill',C.dim).attr('font-size',9).attr('font-family','Courier New').style('opacity',0).text('v1');
  verLbl.transition().delay(600).duration(300).style('opacity',1);

  function critiqueLoop(){
    pkt(svg,cx-86,cy-12,cx-60,cy-92,C.blue,500,0,5,false);
    const t1=setTimeout(()=>pkt(svg,cx+60,cy-92,cx+86,cy-12,C.red,500,0,5,false),700);
    const t2=setTimeout(()=>{
      version++;
      if(version>4)version=1;
      verLbl.text(`v${version}`);
      pkt(svg,cx+130,cy+44,cx-130,cy+44,C.orange,800,0,5,false);
    },1400);
    const t3=setTimeout(critiqueLoop,2500);
    timers.push(t1,t2,t3);
  }
  critiqueLoop();
}

// ── SCENE 11: Multi-Agent Debate ──────────────────────────────────────────
function s11(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'P08: Multi-Agent Debate',C.orange,14,0);

  const debaters=[
    {x:cx-180,y:cy-60,color:C.blue,label:'Agent A'},
    {x:cx-180,y:cy+60,color:C.purple,label:'Agent B'},
    {x:cx+30,y:cy-60,color:C.green,label:'Agent C'},
    {x:cx+30,y:cy+60,color:C.yellow,label:'Agent D'},
  ];
  debaters.forEach((d,i)=>{
    rectN(svg,d.x,d.y,110,46,d.color,d.label,null,i*120+100);
  });

  // Judge
  hexN(svg,cx+180,cy,44,C.red,'Judge',null,500);

  // Debate arrows (agents cross-challenging)
  [[0,1],[1,0],[2,3],[3,2]].forEach(([a,b],i)=>{
    const da=debaters[a],db=debaters[b];
    edgeLine(svg,da.x+45,da.y,db.x+45,db.y,C.dim,null,'3,3',600+i*80);
  });

  // Submit to judge
  debaters.forEach((d,i)=>{
    const dx=cx+180-d.x,dy=cy-d.y,len=Math.sqrt(dx*dx+dy*dy);
    edgeLine(svg,d.x+45,d.y,cx+180-46,cy,d.color,'arrowBlue',null,700+i*80);
  });

  // animated debate packets
  function debate(){
    [[0,1],[1,0],[2,3],[3,2]].forEach(([a,b],i)=>{
      const da=debaters[a],db=debaters[b];
      const t=setTimeout(()=>pkt(svg,da.x+45,da.y,db.x+45,db.y,da.color,500,0,4,false),i*300+200);
      timers.push(t);
    });
    debaters.forEach((d,i)=>{
      const t=setTimeout(()=>pkt(svg,d.x+45,d.y,cx+180-46,cy,d.color,600,0,4,false),1400+i*150);
      timers.push(t);
    });
    // judge emits result
    const t=setTimeout(()=>pkt(svg,cx+180,cy+46,cx+180,cy+100,C.green,400,0,6,false),2600);
    timers.push(t);
    const loop=setTimeout(debate,3400);
    timers.push(loop);
  }
  debate();

  lbl(svg,cx+180,cy+120,'Best Answer',C.green,12,700);
}

// ── SCENE 12: Blackboard ──────────────────────────────────────────────────
function s12(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'P09: Blackboard / Shared State',C.green,14,0);

  // Blackboard center
  svg.append('rect').attr('x',cx-70).attr('y',cy-60).attr('width',140).attr('height',120)
    .attr('rx',8).attr('fill',C.green+'18').attr('stroke',C.green).attr('stroke-width',1.2)
    .style('opacity',0).transition().delay(100).duration(400).style('opacity',1);
  lbl(svg,cx,cy,'Blackboard',C.green,12,200);
  lbl(svg,cx,cy+18,'Shared State',C.dim,11,300);

  const agents=[
    {x:cx-200,y:cy-80,color:C.blue,label:'Agent 1'},
    {x:cx+200,y:cy-80,color:C.orange,label:'Agent 2'},
    {x:cx-200,y:cy+80,color:C.purple,label:'Agent 3'},
    {x:cx+200,y:cy+80,color:C.red,label:'Agent 4'},
  ];
  agents.forEach((a,i)=>{
    rectN(svg,a.x,a.y,110,42,a.color,a.label,null,200+i*120);
    // edges to/from blackboard
    const dx=cx-a.x,dy=cy-a.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    edgeLine(svg,a.x+45*nx,a.y+45*ny,cx-70*nx,cy-60*ny,a.color,null,'3,3',400+i*80);
  });

  // animated read/write
  let writeIdx=0;
  function rwCycle(){
    const a=agents[writeIdx%agents.length];
    const dx=cx-a.x,dy=cy-a.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    // write to board
    pkt(svg,a.x+45*nx,a.y+45*ny,cx-70*nx,cy-60*ny,a.color,500,0,5,false);
    // another reads
    const readIdx=(writeIdx+2)%agents.length;
    const ar=agents[readIdx];
    const dxr=cx-ar.x,dyr=cy-ar.y,lenr=Math.sqrt(dxr*dxr+dyr*dyr);
    const nxr=dxr/lenr,nyr=dyr/lenr;
    const t=setTimeout(()=>pkt(svg,cx-70*nxr,cy-60*nyr,ar.x+45*nxr,ar.y+45*nyr,C.green,500,0,5,false),700);
    timers.push(t);
    writeIdx++;
    const loop=setTimeout(rwCycle,1400);
    timers.push(loop);
  }
  rwCycle();

  lbl(svg,cx,cy+130,'any agent reads or writes',C.dim,12,600);
}

// ── SCENE 13: HITL ────────────────────────────────────────────────────────
function s13(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'P10: Human-in-the-Loop (HITL)',C.red,14,0);

  hexN(svg,cx-190,cy,44,C.blue,'Agent',null,100);
  // Gate
  svg.append('polygon').attr('points',`${cx-60},${cy-20} ${cx-20},${cy} ${cx-60},${cy+20}`)
    .attr('fill','none').attr('stroke',C.red).attr('stroke-width',1.2).style('opacity',0)
    .transition().delay(400).duration(400).style('opacity',1);
  svg.append('text').attr('x',cx-40).attr('y',cy+5).attr('fill',C.red)
    .attr('font-size',10).attr('font-family','Courier New').attr('text-anchor','middle')
    .style('opacity',0).text('?').transition().delay(500).duration(300).style('opacity',1);

  hexN(svg,cx+60,cy,44,C.yellow,'Human',null,400);
  hexN(svg,cx+200,cy-50,36,C.green,'✓ Go',null,600);
  hexN(svg,cx+200,cy+50,36,C.red,'✗ Stop',null,700);

  edgeLine(svg,cx-146,cy,cx-60,cy,C.blue,'arrowBlue',null,500);
  edgeLine(svg,cx-20,cy,cx+16,cy,C.dim,'arrowDim',null,600);
  edgeLine(svg,cx+104,cy-10,cx+164,cy-50,C.green,'arrowGreen',null,700);
  edgeLine(svg,cx+104,cy+10,cx+164,cy+50,C.red,'arrowRed',null,800);

  // blinking gate
  let visible=true;
  const blink=setInterval(()=>{
    visible=!visible;
    svg.select('polygon').attr('stroke',visible?C.red:C.orange);
  },700);
  timers.push(blink);

  // packet arriving at gate
  function gateFlow(){
    pkt(svg,cx-146,cy,cx-60,cy,C.blue,500,0,5,false);
    const t=setTimeout(()=>pkt(svg,cx-20,cy,cx+16,cy,C.dim,400,0,5,false),700);
    const t2=setTimeout(()=>pkt(svg,cx+104,cy-10,cx+164,cy-50,C.green,500,0,5,false),1400);
    const loop=setTimeout(gateFlow,2800);
    timers.push(t,t2,loop);
  }
  gateFlow();

  lbl(svg,cx-40,cy+60,'checkpoint',C.dim,11,900);
  lbl(svg,cx,cy+130,'pause · review · approve or reject',C.dim,12,900);
}

// ── SCENE 14: Bounded Context ─────────────────────────────────────────────
function s14(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'Bounded Context & Memory Management',C.blue,15,0);

  // Context window bar
  const bw=300,bh=50,bx=cx-150,by=cy-80;
  svg.append('rect').attr('x',bx).attr('y',by).attr('width',bw).attr('height',bh)
    .attr('rx',6).attr('fill',C.bg2).attr('stroke',C.border).attr('stroke-width',1.0)
    .style('opacity',0).transition().delay(100).duration(400).style('opacity',1);

  // Fill segments
  const segs=[
    {label:'System',w:50,color:C.purple},
    {label:'History',w:120,color:C.blue},
    {label:'Tools',w:60,color:C.orange},
    {label:'Free',w:70,color:C.border},
  ];
  let xOff=bx;
  segs.forEach((seg,i)=>{
    svg.append('rect').attr('x',xOff).attr('y',by).attr('width',0).attr('height',bh)
      .attr('rx',i===0?6:0).attr('fill',seg.color+'44').attr('stroke','none')
      .style('opacity',0).transition().delay(300+i*150).duration(400).style('opacity',1)
      .transition().duration(500).attr('width',seg.w);
    svg.append('text').attr('x',xOff+seg.w/2).attr('y',by+bh/2+5).attr('text-anchor','middle')
      .attr('fill',seg.color).attr('font-size',8.5).attr('font-family','Courier New').style('opacity',0)
      .text(seg.label).transition().delay(500+i*150).duration(400).style('opacity',1);
    xOff+=seg.w;
  });
  lbl(svg,cx,by+bh+16,'Context Window (limited size)',C.dim,11,700);

  // Memory tier diagram
  const tiers=[
    {y:cy+50,label:'Hot  (context window)',color:C.blue,w:280},
    {y:cy+90,label:'Warm (vector DB / RAG)',color:C.green,w:200},
    {y:cy+130,label:'Cold (archives)',color:C.dim,w:140},
  ];
  tiers.forEach((t2,i)=>{
    svg.append('rect').attr('x',cx-t2.w/2).attr('y',t2.y-12).attr('width',t2.w).attr('height',24)
      .attr('rx',4).attr('fill',t2.color+'18').attr('stroke',t2.color).attr('stroke-width',0.9)
      .style('opacity',0).transition().delay(800+i*150).duration(400).style('opacity',1);
    svg.append('text').attr('x',cx).attr('y',t2.y+5).attr('text-anchor','middle')
      .attr('fill',t2.color).attr('font-size',9).attr('font-family','Courier New').style('opacity',0)
      .text(t2.label).transition().delay(900+i*150).duration(400).style('opacity',1);
  });

  lbl(svg,cx,cy+175,'memory tiering: access frequency drives tier',C.dim,11,1100);
}

// ── SCENE 15: Enterprise Architecture ─────────────────────────────────────
function s15(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,40,'Enterprise Agent Architecture',C.purple,14,0);

  const components=[
    {x:cx,y:cy-140,label:'Agent Cluster',sub:'orchestrator + workers',color:C.blue},
    {x:cx-180,y:cy,label:'Observability',sub:'traces · logs · metrics',color:C.green},
    {x:cx+180,y:cy,label:'Guardrails',sub:'input/output filters',color:C.red},
    {x:cx-180,y:cy+130,label:'Auth & IAM',sub:'scoped credentials',color:C.orange},
    {x:cx+180,y:cy+130,label:'Eval Suite',sub:'automated testing',color:C.purple},
    {x:cx,y:cy+130,label:'Human Review',sub:'HITL checkpoints',color:C.yellow},
  ];

  components.forEach((comp,i)=>{
    const boxW=150;// Expanded from 130 to accommodate longer labels
    rectN(svg,comp.x,comp.y,boxW,48,comp.color,comp.label,comp.sub,i*120+100);
  });

  // connections to agent cluster
  [[1,0],[2,0],[3,0],[4,0],[5,0]].forEach(([a,b],i)=>{
    const ca=components[a],cb=components[b];
    const dx=cb.x-ca.x,dy=cb.y-ca.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    edgeLine(svg,ca.x+65*nx,ca.y+22*ny,cb.x-65*nx,cb.y-22*ny,ca.color,null,'3,3',i*100+700);
  });

  // animated data flow
  function entFlow(){
    [[1,0],[2,0],[5,0]].forEach(([a,b],i)=>{
      const ca=components[a],cb=components[b];
      const dx=cb.x-ca.x,dy=cb.y-ca.y,len=Math.sqrt(dx*dx+dy*dy);
      const nx=dx/len,ny=dy/len;
      const t=setTimeout(()=>pkt(svg,ca.x+65*nx,ca.y+22*ny,cb.x-65*nx,cb.y-22*ny,ca.color,600,0,4,false),i*400+300);
      timers.push(t);
    });
    const loop=setTimeout(entFlow,2500);
    timers.push(loop);
  }
  entFlow();

  lbl(svg,cx,cy+205,'production agents need the whole stack',C.dim,12,1000);
}

// ── SCENE 16: Pattern Decision Guide ──────────────────────────────────────
function s16(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,38,'Which Pattern Should I Use?',C.yellow,15,0);

  // Decision tree nodes
  const q1={x:cx,y:cy-160,label:'Single agent\nor multi?',color:C.blue};
  const q2={x:cx-160,y:cy-60,label:'Tools enough?',color:C.green};
  const q3={x:cx+160,y:cy-60,label:'Order matters?',color:C.purple};
  const a1={x:cx-240,y:cy+40,label:'ReAct\nP01',color:C.blue};
  const a2={x:cx-80,y:cy+40,label:'Orch-Worker\nP02',color:C.green};
  const a3={x:cx+80,y:cy+40,label:'Pipeline\nP03',color:C.purple};
  const a4={x:cx+230,y:cy+40,label:'Fan-out\nP04',color:C.orange};
  const q4={x:cx,y:cy+130,label:'Need quality\nchecks?',color:C.red};
  const a5={x:cx-100,y:cy+210,label:'+ Reflection\nP07',color:C.red};
  const a6={x:cx+100,y:cy+210,label:'+ HITL P10\nor Debate P08',color:C.yellow};

  const allNodes=[q1,q2,q3,a1,a2,a3,a4,q4,a5,a6];
  allNodes.forEach((n,i)=>{
    const isQ=n.label.includes('?');
    if(isQ){
      rectN(svg,n.x,n.y,120,36,n.color,n.label.split('\n')[0],n.label.split('\n')[1]||null,i*80+100);
    } else {
      hexN(svg,n.x,n.y,30,n.color,n.label.split('\n')[0],n.label.split('\n')[1]||null,i*80+100);
    }
  });

  // Edges
  const edges=[
    [q1,q2,C.green,'yes'],[q1,q3,C.purple,'multi'],
    [q2,a1,C.blue,'yes'],[q2,a2,C.green,'no'],
    [q3,a3,C.purple,'yes'],[q3,a4,C.orange,'no'],
    [a2,q4,C.dim,''],[a3,q4,C.dim,''],
    [q4,a5,C.red,'auto'],[q4,a6,C.yellow,'risky'],
  ];
  edges.forEach(([src,dst,color,lbl2],i)=>{
    const dx=dst.x-src.x,dy=dst.y-src.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    const r=30;
    edgeLine(svg,src.x+r*nx,src.y+r*ny,dst.x-r*nx,dst.y-r*ny,color,'arrowDim',null,i*60+600);
    if(lbl2){
      const mx=(src.x+dst.x)/2+ny*12,my=(src.y+dst.y)/2-nx*12;
      lbl(svg,mx,my,lbl2,color,12,i*60+700);
    }
  });
}

/// ── SCENE 17: Common Failure Modes ─────────────────────────────────────────
function s17(svg,w,h){
  const cx=w/2,cy=h/2+8;
  lbl(svg,cx,34,'Common Agent Failure Modes',C.red,15,0);

  // 5 failures evenly spaced on a ring — avoids any overlap with the central agent
  const R=Math.max(120,Math.min(w,h)*0.29);
  const failures=[
    {angle:-90, color:C.red,    icon:'↻', label:'Infinite Loop',     desc:'stuck reasoning'},
    {angle:-18, color:C.orange, icon:'↑', label:'Context Overflow',  desc:'window fills up'},
    {angle: 54, color:C.yellow, icon:'✗', label:'Tool Hallucination',desc:'invents args'},
    {angle:126, color:C.purple, icon:'⚡',label:'Cascading Error',    desc:'spreads downstream'},
    {angle:198, color:C.blue,   icon:'$', label:'Cost Runaway',       desc:'budget exceeded'},
  ];

  failures.forEach(f=>{
    const rad=f.angle*Math.PI/180;
    f.x=cx+R*Math.cos(rad);
    f.y=cy+R*Math.sin(rad);
  });

  // Draw arrows first so nodes render on top
  failures.forEach((f,i)=>{
    const dx=f.x-cx,dy=f.y-cy,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    edgeLine(svg,cx+28*nx,cy+28*ny,f.x-38*nx,f.y-38*ny,f.color,'arrowDim','4,3',i*80+200);
  });

  // Central agent node
  hexN(svg,cx,cy,28,C.dim,'Agent',null,0);

  // Pulsing danger ring emanating from centre
  const danger=svg.append('circle').attr('cx',cx).attr('cy',cy).attr('r',28)
    .attr('fill','none').attr('stroke',C.red).attr('stroke-width',1.2).style('opacity',0);
  function pulse(){
    danger.attr('r',28).style('opacity',.8)
      .transition().duration(900).attr('r',R*0.48).style('opacity',0)
      .on('end',()=>{const t=setTimeout(pulse,300);timers.push(t);});
  }
  pulse();

  // Failure nodes (drawn after arrows so they sit on top)
  failures.forEach((f,i)=>{
    hexN(svg,f.x,f.y,36,f.color,f.icon,null,i*120+100);
    const labelSize=responsiveFontSize(11,10,12);
    const descSize=responsiveFontSize(12,11,13);
    lbl(svg,f.x,f.y+50,f.label,f.color,labelSize,i*120+350);
    lbl(svg,f.x,f.y+62,f.desc,C.dim,descSize,i*120+400);
  });

  lbl(svg,cx,h-20,'design defenses for each before deployment',C.dim,12,1100);
}

// ── SCENE 18: Observability ────────────────────────────────────────────────
function s18(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,38,'Observability & Tracing',C.green,15,0);

  // Trace tree
  const root={x:cx,y:cy-170,label:'LLM Call',color:C.blue,w:100,h:32};
  const children=[
    {x:cx-160,y:cy-80,label:'Tool: search',color:C.orange,w:100,h:28},
    {x:cx+20,y:cy-80,label:'Tool: read_file',color:C.orange,w:108,h:28},
    {x:cx+160,y:cy-20,label:'Sub-agent',color:C.purple,w:96,h:28},
  ];
  const grandchildren=[
    {x:cx-160,y:cy+10,label:'HTTP GET',color:C.dim,w:88,h:24,parent:0},
    {x:cx+20,y:cy+10,label:'fs.read()',color:C.dim,w:80,h:24,parent:1},
    {x:cx+100,y:cy+70,label:'LLM Call',color:C.blue,w:80,h:24,parent:2},
    {x:cx+215,y:cy+70,label:'Tool: write',color:C.orange,w:88,h:24,parent:2},
  ];

  // Draw root
  rectN(svg,root.x,root.y,root.w,root.h,root.color,root.label,null,100);

  // Duration bar next to root
  svg.append('rect').attr('x',root.x+root.w/2+10).attr('y',root.y-8).attr('width',0).attr('height',16)
    .attr('rx',3).attr('fill',root.color+'44').attr('stroke',root.color).attr('stroke-width',0.9)
    .style('opacity',0).transition().delay(300).duration(400).style('opacity',1)
    .transition().duration(600).attr('width',60);
  lbl(svg,root.x+root.w/2+45,root.y+5,'1.2s',root.color,12,700);

  children.forEach((c,i)=>{
    rectN(svg,c.x,c.y,c.w,c.h,c.color,c.label,null,200+i*120);
    edgeLine(svg,root.x,root.y+root.h/2,c.x,c.y-c.h/2,C.border,null,'2,2',300+i*100);
    // duration
    const dur=['0.3s','0.1s','0.8s'][i];
    lbl(svg,c.x+c.w/2+22,c.y+4,dur,c.color,12,500+i*100);
  });

  grandchildren.forEach((gc,i)=>{
    const par=children[gc.parent];
    rectN(svg,gc.x,gc.y,gc.w,gc.h,gc.color,gc.label,null,600+i*100);
    edgeLine(svg,par.x,par.y+par.h/2,gc.x,gc.y-gc.h/2,C.border,null,'2,2',700+i*80);
  });

  // Legend
  lbl(svg,cx-160,cy+130,'span = one unit of work',C.dim,11,900);
  lbl(svg,cx+120,cy+130,'trace = full call tree',C.dim,11,1000);

  // Animated packet flowing through trace
  function traceFlow(){
    pkt(svg,root.x,root.y+16,children[0].x,children[0].y-14,C.blue,400,0,4,false);
    const t1=setTimeout(()=>pkt(svg,children[0].x,children[0].y+14,grandchildren[0].x,grandchildren[0].y-12,C.orange,350,0,3,false),500);
    const t2=setTimeout(()=>pkt(svg,root.x,root.y+16,children[2].x,children[2].y-14,C.purple,500,0,4,false),900);
    const loop=setTimeout(traceFlow,2500);
    timers.push(t1,t2,loop);
  }
  traceFlow();
}

// ── SCENE 19: Token Budgets ───────────────────────────────────────────────
function s19(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,38,'Token Budget Control',C.green,15,0);

  // Budget meter bar
  const barX=cx-140,barY=cy-120,barW=280,barH=32;
  svg.append('rect').attr('x',barX).attr('y',barY).attr('width',barW).attr('height',barH)
    .attr('rx',6).attr('fill',C.bg2).attr('stroke',C.border).attr('stroke-width',1.0);
  const fill=svg.append('rect').attr('x',barX).attr('y',barY).attr('width',0).attr('height',barH)
    .attr('rx',6).attr('fill',C.green);
  fill.transition().delay(300).duration(900).attr('width',barW*0.72);
  lbl(svg,cx,barY+barH/2+5,'72% of token budget used',C.text,11,400);

  // Three budget levels
  const levels=[
    {label:'① Per-call budget',sub:'max context size',color:C.blue,y:cy-30},
    {label:'② Per-task budget',sub:'50K token cap',color:C.orange,y:cy+50},
    {label:'③ Per-agent budget',sub:'daily spend limit',color:C.purple,y:cy+130},
  ];
  levels.forEach((lv,i)=>{
    rectN(svg,cx,lv.y,220,36,lv.color,lv.label,lv.sub,500+i*150);
  });

  // Emergency cutoff
  rectN(svg,cx,cy+215,160,32,C.red,'CUTOFF',null,900);
  edgeLine(svg,cx,cy+130+18,cx,cy+215-16,C.red,'arrowRed','4,3',950);

  // Packet loop — tokens being consumed
  function spend(){
    const t=pkt(svg,barX+10,barY+barH/2,barX+barW*0.72,barY+barH/2,C.green,800,0,4,false);
    const id=setTimeout(spend,1200);
    timers.push(id);
  }
  spend();
}

// ── SCENE 20: Caching ─────────────────────────────────────────────────────
function s20(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,38,'Caching Layers',C.blue,15,0);

  // Three cache layers stacked
  const layers=[
    {label:'Tool Result Cache',sub:'API / search results',color:C.orange,y:cy-130},
    {label:'LLM Response Cache',sub:'prompt → completion',color:C.blue,y:cy-30},
    {label:'Knowledge Cache',sub:'embeddings + chunks',color:C.purple,y:cy+70},
  ];
  layers.forEach((l,i)=>{
    rectN(svg,cx-60,l.y,210,38,l.color,l.label,l.sub,150+i*180);
    // Cache HIT indicator
    rectN(svg,cx+130,l.y,90,36,C.green,'HIT',null,500+i*180);
    edgeLine(svg,cx+35,l.y,cx+95,l.y,C.dim,'arrowDim',null,600+i*180);
  });

  // Incoming request → check cache flow
  rectN(svg,cx-220,cy-30,90,36,C.dim,'Request',null,100);
  edgeLine(svg,cx-175,cy-30,cx-165,cy-30,C.dim,'arrowDim',null,200);

  // TTL label
  lbl(svg,cx+130,cy+150,'TTL: 1h',C.dim,11,1000);

  // Animate cache hit packet
  function cacheHit(){
    const layer=layers[Math.floor(Math.random()*layers.length)];
    pkt(svg,cx-165,layer.y,cx+95,layer.y,C.green,600,0,5,false);
    const id=setTimeout(cacheHit,900);
    timers.push(id);
  }
  cacheHit();
}

// ── SCENE 21: Batch Processing ────────────────────────────────────────────
function s21(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,38,'Batch vs Sequential',C.orange,15,0);

  // Sequential row — 5 individual calls
  lbl(svg,120,cy-120,'Sequential',C.dim,12,0);
  [0,1,2,3,4].forEach((i)=>{
    rectN(svg,80+i*78,cy-85,60,30,C.blue,`T${i+1}`,null,100+i*120);
    if(i<4) edgeLine(svg,110+i*78,cy-85,118+i*78,cy-85,C.dim,'arrowDim',null,200+i*120);
  });
  lbl(svg,cx,cy-50,'5 LLM calls',C.red,11,700);

  // Batch row — 1 big call
  lbl(svg,120,cy+10,'Batch',C.dim,12,0);
  rectN(svg,cx,cy+50,320,38,C.green,'T1 + T2 + T3 + T4 + T5',null,800);
  lbl(svg,cx,cy+90,'1 LLM call · 98% cost reduction',C.green,11,1000);

  // Animate: packets arriving into batch box
  function batchIn(){
    [0,1,2,3,4].forEach((i)=>{
      const t=setTimeout(()=>{
        pkt(svg,80+i*78,cy-70,cx,cy+50,C.orange,500,0,4,false);
      },i*200);
      timers.push(t);
    });
    const loop=setTimeout(batchIn,2000);
    timers.push(loop);
  }
  batchIn();
}

// ── TRANSITION FUNCTIONS ──────────────────────────────────────────────────

const scenes = [s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14,s15,s16,s17,s18,s19,s20,s21];
