function drawStatelessAgent(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const cx=w/2;

  // Divider
  g.append('line').attr('x1',cx).attr('y1',30).attr('x2',cx).attr('y2',h-30)
    .attr('stroke',C.border).attr('stroke-width',1).attr('stroke-dasharray','4,4')
    .style('opacity',0).transition().duration(400).style('opacity',1);

  lbl(g,cx*0.5,38,'NO MEMORY',C.red,11,0);
  lbl(g,cx*1.5,38,'WITH MEMORY',C.green,11,0);

  // Left side: cold sessions
  const sessions=[{y:110},{y:220},{y:330}];
  sessions.forEach((s,i)=>{
    const sg=g.append('g').style('opacity',0);
    sg.transition().delay(i*200+100).duration(400).style('opacity',1);
    sg.append('rect').attr('x',40).attr('y',s.y-24).attr('width',cx-80).attr('height',48)
      .attr('rx',6).attr('fill',C.red+'12').attr('stroke',C.red).attr('stroke-width',1.2);
    const sessionSize=responsiveFontSize(11,10,12);
    const sessionSubSize=responsiveFontSize(10,9,11);
    sg.append('text').attr('x',cx*0.5).attr('y',s.y-6).attr('text-anchor','middle')
      .attr('fill',C.red).attr('font-size',sessionSize).attr('font-family','Courier New').text(`Session ${i+1}`);
    sg.append('text').attr('x',cx*0.5).attr('y',s.y+12).attr('text-anchor','middle')
      .attr('fill',C.dim).attr('font-size',sessionSubSize).attr('font-family','Courier New').text('starts cold');
  });
  // Fading arrows between sessions (left)
  sessions.slice(0,-1).forEach((s,i)=>{
    const fa=g.append('g').style('opacity',0);
    fa.transition().delay(i*200+500).duration(300).style('opacity',.4);
    fa.append('line').attr('x1',cx*0.5).attr('y1',s.y+24).attr('x2',cx*0.5).attr('y2',sessions[i+1].y-24)
      .attr('stroke',C.dim).attr('stroke-width',1.5).attr('stroke-dasharray','3,4')
      .attr('marker-end','url(#arrowDim)');
    const contextSize=responsiveFontSize(9,8.5,10);
    fa.append('text').attr('x',cx*0.5+18).attr('y',s.y+42).attr('fill',C.dim).attr('font-size',contextSize)
      .attr('font-family','Courier New').text('context lost');
  });

  // Right side: sessions with memory
  const rSessions=[{y:110,col:C.green},{y:220,col:C.blue},{y:330,col:C.orange}];
  rSessions.forEach((s,i)=>{
    const sg=g.append('g').style('opacity',0);
    sg.transition().delay(i*200+300).duration(400).style('opacity',1);
    sg.append('rect').attr('x',cx+40).attr('y',s.y-24).attr('width',cx-80).attr('height',48)
      .attr('rx',6).attr('fill',s.col+'18').attr('stroke',s.col).attr('stroke-width',1.5);
    sg.append('text').attr('x',cx*1.5).attr('y',s.y-6).attr('text-anchor','middle')
      .attr('fill',s.col).attr('font-size',11).attr('font-family','Courier New').text(`Session ${i+1}`);
    sg.append('text').attr('x',cx*1.5).attr('y',s.y+12).attr('text-anchor','middle')
      .attr('fill',C.dim).attr('font-size',10).attr('font-family','Courier New').text('context flows in');
  });
  // Persistent arrows between sessions (right)
  rSessions.slice(0,-1).forEach((s,i)=>{
    const pa=g.append('g').style('opacity',0);
    pa.transition().delay(i*200+700).duration(400).style('opacity',1);
    pa.append('line').attr('x1',cx*1.5).attr('y1',s.y+24).attr('x2',cx*1.5).attr('y2',rSessions[i+1].y-24)
      .attr('stroke',C.green).attr('stroke-width',2).attr('marker-end','url(#arrowGreen)');
    pkt(g,cx*1.5,s.y+24,cx*1.5,rSessions[i+1].y-24,C.green,400,i*300+900,4,true);
  });

  lbl(g,cx*0.5,h-40,'no context · no preferences',C.red,10,1200);
  lbl(g,cx*1.5,h-40,'recalls · adapts · improves',C.green,10,1200);
}

function drawFourRings(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const cx=w*.31, cy=h/2+10, labelX=w*.625;
  const rings=[
    {r:39, color:C.blue,  label:'In-Context', sub:'fast · ephemeral', latency:'< 1ms'},
    {r:75, color:C.green, label:'Semantic', sub:'fuzzy · persistent', latency:'~50ms'},
    {r:111,color:C.purple,label:'Episodic', sub:'interaction-specific', latency:'~100ms'},
    {r:144,color:C.orange,label:'Procedural', sub:'baked in · durable', latency:'~0ms*'},
  ];
  rings.forEach((ring,i)=>{
    const rg=g.append('g').style('opacity',0);
    rg.transition().delay(i*250).duration(500).style('opacity',1);
    rg.append('circle').attr('cx',cx).attr('cy',cy).attr('r',ring.r)
      .attr('fill','none').attr('stroke',ring.color).attr('stroke-width',1.8)
      .attr('stroke-dasharray',i===0?'none':'6,3');
    const labelY=cy+(i-(rings.length-1)/2)*60;
    const angle=Math.atan2(labelY-cy,labelX-cx);
    rg.append('line')
      .attr('x1',cx+ring.r*Math.cos(angle)).attr('y1',cy+ring.r*Math.sin(angle))
      .attr('x2',labelX-6).attr('y2',labelY)
      .attr('stroke',ring.color).attr('stroke-width',1).style('opacity',.5);
    const ringLabelSize=responsiveFontSize(11,10,12);
    const ringSubSize=responsiveFontSize(9.5,9,10.5);
    rg.append('text').attr('x',labelX).attr('y',labelY-4).attr('fill',ring.color)
      .attr('font-size',ringLabelSize).attr('font-family','Courier New').text(ring.label);
    rg.append('text').attr('x',labelX).attr('y',labelY+18).attr('fill',C.dim)
      .attr('font-size',ringSubSize).attr('font-family','Courier New').text(ring.sub);
  });
  // Center dot
  const cg=g.append('g').style('opacity',0);
  cg.transition().delay(100).duration(400).style('opacity',1);
  cg.append('circle').attr('cx',cx).attr('cy',cy).attr('r',8)
    .attr('fill',C.blue).attr('filter','url(#glow)');
  // Animated pulse radiating outward
  function pulse(){
    const p=g.append('circle').attr('cx',cx).attr('cy',cy).attr('r',10)
      .attr('fill','none').attr('stroke',C.blue).attr('stroke-width',1.5)
      .style('opacity',.8);
    p.transition().duration(1800).attr('r',rings[3].r+20).style('opacity',0)
      .on('end',()=>{p.remove(); const id=setTimeout(pulse,600); timers.push(id);});
  }
  const id=setTimeout(pulse,1200); timers.push(id);
  lbl(g,cx,h-25,'↑ persistence · cost · latency',C.dim,10,1200);
}

function drawMemoryMindset(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const cx=w/2;
  const q1y=h*0.18, q2y=h*0.38, q3y=h*0.58;

  // Questions as diamond nodes
  const questions=[
    {y:q1y,q:'Within session?'},
    {y:q2y,q:'Cross-session?'},
    {y:q3y,q:'Semantic search?'},
  ];
  questions.forEach((q,i)=>{
    diamondN(g,cx,q.y,58,C.orange,q.q,i*200);
  });

  // "Yes" branches (left) → recommendations
  const yesItems=[
    {x:w*0.2,y:q1y+10,col:C.blue,label:'In-Context',sub:'use it now'},
    {x:w*0.2,y:q2y+10,col:C.purple,label:'Episodic',sub:'per-user facts'},
    {x:w*0.2,y:q3y+10,col:C.green,label:'Vector Store',sub:'semantic retrieval'},
  ];
  yesItems.forEach((item,i)=>{
    rectN(g,item.x,item.y,160,54,item.col,item.label,item.sub,i*200+400);
    edgeLine(g,cx-34,questions[i].y,item.x+44,item.y,item.col,'arrowBlue',null,i*200+600);
    lbl(g,(cx-34+item.x+44)/2,questions[i].y-14,'yes',item.col,10,i*200+700);
  });

  // "No" branches (down between diamonds)
  for(let i=0;i<2;i++){
    edgeLine(g,cx,questions[i].y+30,cx,questions[i+1].y-30,C.dim,'arrowDim','4,3',i*200+500);
    lbl(g,cx+20,(questions[i].y+questions[i+1].y)/2,'no',C.dim,10,i*200+600);
  }
  // Final "no" branch → procedural
  const procX=w*0.2, procY=q3y+100;
  const noG=g.append('g').style('opacity',0);
  noG.transition().delay(1000).duration(400).style('opacity',1);
  edgeLine(g,cx,q3y+30,procX,procY-16,C.orange,'arrowOrange',null,1000);
  rectN(g,procX,procY,230,54,C.orange,'Procedural','system prompt',800);
  lbl(g,(cx+procX)/2+10,(q3y+30+procY-16)/2,'no',C.orange,10,1100);
}

// ── PART 2 ───────────────────────────────────────────────────────────────────

function drawContextWindow(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const cx=w/2;
  const barY=h*.30, barH=48, barW=w-80, bx=40;

  // Window label
  lbl(g,cx,barY-64,'Context Window — 128k tokens',C.text,13,0);

  // Segments
  const segs=[
    {label:'System Prompt',pct:.18,color:C.blue,sub:'instructions'},
    {label:'Retrieved Docs',pct:.22,color:C.orange,sub:'injected knowledge'},
    {label:'History',pct:.32,color:C.purple,sub:'recent turns'},
    {label:'Current Turn',pct:.14,color:C.green,sub:'user message'},
    {label:'Available',pct:.14,color:C.dim,sub:'free space'},
  ];
  let xCur=bx;
  segs.forEach((seg,i)=>{
    const sw=barW*seg.pct;
    const sg=g.append('g').style('opacity',0);
    sg.transition().delay(i*120+100).duration(400).style('opacity',1);
    sg.append('rect').attr('x',xCur).attr('y',barY).attr('width',sw).attr('height',barH)
      .attr('fill',seg.color+'22').attr('stroke',seg.color).attr('stroke-width',1.2)
      .attr('rx',i===0?6:i===segs.length-1?6:0);
    // Keep long labels out of the narrow segments of the proportional bar.
    const labelX=bx+(i%2)*w*.46;
    const labelY=barY+barH+46+Math.floor(i/2)*64;
    sg.append('text').attr('x',labelX).attr('y',labelY)
      .attr('fill',seg.color).attr('font-size',10).attr('font-family','Courier New')
      .text(`${seg.label} · ${Math.round(seg.pct*100)}%`);
    sg.append('text').attr('x',labelX).attr('y',labelY+24)
      .attr('fill',C.dim).attr('font-size',9).attr('font-family','Courier New').text(seg.sub);
    xCur+=sw;
  });

  // Window border
  const bg=g.append('g').style('opacity',0);
  bg.transition().duration(300).style('opacity',1);
  bg.append('rect').attr('x',bx).attr('y',barY).attr('width',barW).attr('height',barH)
    .attr('rx',6).attr('fill','none').attr('stroke',C.border).attr('stroke-width',2);

  // Fill gauge
  const fillPct=1-segs[segs.length-1].pct;
  lbl(g,w*.69,barY+barH+181,`${Math.round(fillPct*100)}% used`,C.orange,13,800);

  // Overflow warning
  const warnG=g.append('g').style('opacity',0);
  warnG.transition().delay(1200).duration(500).style('opacity',1);
  warnG.append('rect').attr('x',cx-160).attr('y',h-80).attr('width',320).attr('height',52)
    .attr('rx',6).attr('fill',C.red+'15').attr('stroke',C.red).attr('stroke-width',1.2);
  const warnSize=responsiveFontSize(11,10,12);
  const warning=warnG.append('text').attr('text-anchor','middle').attr('data-autofit','off')
    .attr('fill',C.red).attr('font-size',warnSize).attr('font-family','Courier New');
  warning.append('tspan').attr('x',cx).attr('y',h-59).text('Overflow evicts the');
  warning.append('tspan').attr('x',cx).attr('y',h-37).text('oldest context first');

  // Priority arrow
  lbl(g,cx,barY-23,'← higher priority',C.dim,9,1400);
}

function drawHistoryStrategies(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const strategies=[
    {label:'Full', color:C.blue, desc:'all turns kept',turns:8,show:8},
    {label:'Windowed (N=3)',color:C.green,desc:'last 3 turns',turns:8,show:3},
    {label:'Summarized', color:C.purple,desc:'summary + recent',turns:8,show:4,summary:true},
    {label:'Semantic', color:C.orange,desc:'most relevant turns',turns:8,show:3,selected:[0,3,6]},
  ];
  const rowH=h/5, tW=14, tGap=4;
  strategies.forEach((s,si)=>{
    const rowY=rowH*(si+0.5)+20;
    const sg=g.append('g').style('opacity',0);
    sg.transition().delay(si*180+100).duration(400).style('opacity',1);
    sg.append('text').attr('x',8).attr('y',rowY+5).attr('fill',s.color)
      .attr('font-size',11).attr('font-family','Courier New').text(s.label);
    sg.append('text').attr('x',8).attr('y',rowY+20).attr('fill',C.dim)
      .attr('font-size',9.5).attr('font-family','Courier New').text(s.desc);
    // Draw turn blocks
    const startX=w*0.38;
    for(let t=0;t<s.turns;t++){
      const tx=startX+t*(tW+tGap);
      let col=C.dim, opacity=0.2;
      if(s.selected){col=s.selected.includes(t)?s.color:C.dim; opacity=s.selected.includes(t)?1:0.2;}
      else if(s.summary && t<s.turns-s.show){col=C.purple; opacity=0.5;}
      else if(t>=s.turns-s.show){col=s.color; opacity=1;}
      sg.append('rect').attr('x',tx).attr('y',rowY-14).attr('width',tW).attr('height',28)
        .attr('rx',3).attr('fill',col+'30').attr('stroke',col).attr('stroke-width',1.2)
        .style('opacity',opacity);
    }
    // Summary block
    if(s.summary){
      const sumX=startX;
      sg.append('rect').attr('x',sumX-2).attr('y',rowY-16).attr('width',(s.turns-s.show)*(tW+tGap)+4).attr('height',32)
        .attr('rx',4).attr('fill','none').attr('stroke',C.purple).attr('stroke-width',1.5)
        .attr('stroke-dasharray','4,3');
      sg.append('text').attr('x',sumX+(s.turns-s.show)*(tW+tGap)/2-2).attr('y',rowY-22)
        .attr('text-anchor','middle').attr('fill',C.purple).attr('font-size',8.5)
        .attr('font-family','Courier New').text('Σ summary');
    }
    // "now" marker
    lbl(g,startX+s.turns*(tW+tGap)+6,rowY+4,'←now',C.dim,9,si*180+600);
  });
  lbl(g,w/2,h-20,'turns in window (each box = 1 turn)',C.dim,10,1200);
}

function drawStructuredState(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const cy=h/2;
  const nodes=[
    {x:w*0.1, label:'State\nDoc', color:C.orange},
    {x:w*0.3, label:'Inject\nto Prompt', color:C.blue},
    {x:w*0.5, label:'Model\nReads', color:C.purple},
    {x:w*0.7, label:'Model\nUpdates', color:C.green},
    {x:w*0.9, label:'Parse\n& Store', color:C.orange},
  ];
  nodes.forEach((n,i)=>{
    const r=34;
    hexN(g,n.x,cy,r,n.color,n.label.split('\n')[0],n.label.split('\n')[1],i*150);
  });
  // Edges
  for(let i=0;i<nodes.length-1;i++){
    const a=nodes[i],b=nodes[i+1];
    edgeLine(g,a.x+38,cy,b.x-38,cy,C.border,'arrowDim',null,i*150+200);
    pkt(g,a.x+38,cy,b.x-38,cy,nodes[i].color,450,i*200+600,5,true);
  }
  // Return arrow (curved feedback loop)
  const ay=cy+75;
  g.append('path')
    .attr('d',`M${nodes[4].x},${cy+36} C${nodes[4].x},${ay+20} ${nodes[0].x},${ay+20} ${nodes[0].x},${cy+36}`)
    .attr('stroke',C.orange).attr('stroke-width',1.5).attr('fill','none')
    .attr('stroke-dasharray','5,4').attr('marker-end','url(#arrowOrange)')
    .style('opacity',0).transition().delay(1200).duration(500).style('opacity',1);
  lbl(g,w/2,cy+ay-28,'persisted → re-injected next turn',C.orange,10,1500);
  // XML hint
  const xmlG=g.append('g').style('opacity',0);
  xmlG.transition().delay(1800).duration(400).style('opacity',1);
  xmlG.append('rect').attr('x',w*0.3-52).attr('y',cy-95).attr('width',w*0.4).attr('height',52)
    .attr('rx',5).attr('fill',C.bg2||'#161b22').attr('stroke',C.border).attr('stroke-width',1);
  xmlG.append('text').attr('x',w*0.5).attr('y',cy-74).attr('text-anchor','middle')
    .attr('fill',C.blue).attr('font-size',10.5).attr('font-family','Courier New').text('<state>');
  xmlG.append('text').attr('x',w*0.5).attr('y',cy-58).attr('text-anchor','middle')
    .attr('fill',C.dim).attr('font-size',10).attr('font-family','Courier New').text('  task: research report · step: 3/7');
  xmlG.append('text').attr('x',w*0.5).attr('y',cy-44).attr('text-anchor','middle')
    .attr('fill',C.blue).attr('font-size',10.5).attr('font-family','Courier New').text('</state>');
}

// ── PART 3 ───────────────────────────────────────────────────────────────────

function drawVectorRetrieval(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const cy=h*0.38;
  const steps=[
    {x:w*0.1, label:'User Query', color:C.blue},
    {x:w*0.28,label:'Embed', color:C.purple},
    {x:w*0.5, label:'Vector Store', color:C.orange,wide:true},
    {x:w*0.73,label:'Top-K Chunks', color:C.green},
    {x:w*0.88,label:'Context', color:C.blue},
  ];
  steps.forEach((n,i)=>{
    const rw=n.wide?110:90, rh=38;
    rectN(g,n.x,cy,rw+20,rh+8,n.color,n.label,null,i*180);
  });
  // Edges
  const gaps=[[steps[0].x+45,steps[1].x-45],[steps[1].x+45,steps[2].x-55],[steps[2].x+55,steps[3].x-45],[steps[3].x+45,steps[4].x-45]];
  gaps.forEach(([x1,x2],i)=>{
    edgeLine(g,x1,cy,x2,cy,C.border,'arrowDim',null,i*180+300);
    pkt(g,x1,cy,x2,cy,steps[i].color,500,i*250+600,5,true);
  });

  // Similarity scores below vector store
  const vsX=steps[2].x;
  const scores=[
    {label:'doc_chunk_042',score:.92,col:C.green},
    {label:'doc_chunk_107',score:.87,col:C.green},
    {label:'doc_chunk_015',score:.81,col:C.yellow},
    {label:'doc_chunk_203',score:.62,col:C.dim},
    {label:'doc_chunk_088',score:.58,col:C.dim},
  ];
  const scY=cy+65;
  lbl(g,vsX,scY-10,'similarity scores',C.dim,10,900);
  scores.forEach((sc,i)=>{
    const sg=g.append('g').style('opacity',0);
    sg.transition().delay(i*80+1000).duration(350).style('opacity',1);
    const barW=Math.round(sc.score*80);
    sg.append('rect').attr('x',vsX-42).attr('y',scY+i*22+4).attr('width',barW).attr('height',14)
      .attr('rx',2).attr('fill',sc.col+'30').attr('stroke',sc.col).attr('stroke-width',1);
    sg.append('text').attr('x',vsX-44).attr('y',scY+i*22+15).attr('text-anchor','end')
      .attr('fill',C.dim).attr('font-size',9).attr('font-family','Courier New').text(sc.label);
    sg.append('text').attr('x',vsX-42+barW+4).attr('y',scY+i*22+15).attr('fill',sc.col)
      .attr('font-size',9.5).attr('font-family','Courier New').text(sc.score.toFixed(2));
  });
  // Top-3 bracket
  const bG=g.append('g').style('opacity',0);
  bG.transition().delay(1600).duration(400).style('opacity',1);
  bG.append('line').attr('x1',vsX+46).attr('y1',scY+4).attr('x2',vsX+46).attr('y2',scY+3*22+4)
    .attr('stroke',C.green).attr('stroke-width',2);
  bG.append('text').attr('x',vsX+50).attr('y',scY+3*22/2+10).attr('fill',C.green)
    .attr('font-size',9.5).attr('font-family','Courier New').text('top-K');
}

function drawGoodRetrievals(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const stages=[
    {x:w*0.12,label:'Raw Query',sub:'"pricing?"',color:C.dim,precision:.42},
    {x:w*0.37,label:'Rewritten',sub:'expanded query',color:C.blue,precision:.64},
    {x:w*0.62,label:'+ HyDE',sub:'ideal answer embed',color:C.purple,precision:.78},
    {x:w*0.87,label:'Reranked',sub:'cross-encoder',color:C.green,precision:.91},
  ];
  const cy=h*0.42;
  stages.forEach((s,i)=>{
    hexN(g,s.x,cy,50,s.color,s.label,s.sub,i*200);
  });
  // Arrows between stages
  for(let i=0;i<stages.length-1;i++){
    edgeLine(g,stages[i].x+44,cy,stages[i+1].x-44,cy,C.border,'arrowDim',null,i*200+300);
    pkt(g,stages[i].x+44,cy,stages[i+1].x-44,cy,stages[i+1].color,500,i*250+500,5,true);
  }
  // Precision bars below
  const barBaseY=cy+70;
  stages.forEach((s,i)=>{
    const barH=s.precision*80;
    const sg=g.append('g').style('opacity',0);
    sg.transition().delay(i*200+400).duration(500).style('opacity',1);
    sg.append('rect').attr('x',s.x-18).attr('y',barBaseY+80-barH).attr('width',36).attr('height',barH)
      .attr('rx',3).attr('fill',s.color+'30').attr('stroke',s.color).attr('stroke-width',1.5);
    sg.append('text').attr('x',s.x).attr('y',barBaseY+95).attr('text-anchor','middle')
      .attr('fill',s.color).attr('font-size',12).attr('font-family','Courier New').text(`${Math.round(s.precision*100)}%`);
  });
  lbl(g,w/2,barBaseY+112,'precision at each pipeline stage',C.dim,10,1400);
  lbl(g,w*0.01,barBaseY+40,'precision',C.dim,9.5,1400);
}

function drawEpisodicMemory(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');

  const sess1Y=h*0.18, sess2Y=h*0.72;
  const storeX=w*0.5, storeY=h*0.46;

  // Session 1
  rectN(g,w*0.22,sess1Y,200,58,C.blue,'Session 1','turns 1–12',0);
  // Extract action
  const eG=g.append('g').style('opacity',0);
  eG.transition().delay(300).duration(400).style('opacity',1);
  rectN(g,w*0.6,sess1Y,220,58,C.orange,'Extract Facts','LLM call',200);
  edgeLine(g,w*0.22+70,sess1Y,w*0.6-55,sess1Y,C.orange,'arrowOrange',null,400);
  pkt(g,w*0.22+70,sess1Y,w*0.6-55,sess1Y,C.orange,500,500,4,false);

  // Memory store
  rectN(g,storeX,storeY,240,62,C.purple,'Episodic Store','embeddings',600);

  // Memories extracted
  const mems=['prefers bullet points','using macOS 14','works in finance'];
  mems.forEach((m,i)=>{
    const mg=g.append('g').style('opacity',0);
    mg.transition().delay(i*150+800).duration(400).style('opacity',1);
    mg.append('rect').attr('x',w*0.6+60).attr('y',sess1Y-16+i*26).attr('width',w*0.33).attr('height',22)
      .attr('rx',4).attr('fill',C.purple+'15').attr('stroke',C.purple).attr('stroke-width',1);
    mg.append('text').attr('x',w*0.6+68).attr('y',sess1Y-1+i*26).attr('fill',C.purple)
      .attr('font-size',10).attr('font-family','Courier New').text(m);
    pkt(g,w*0.6+55,sess1Y+i*6,storeX,storeY-24,C.purple,600,i*200+1000,4,false);
    edgeLine(g,w*0.6+55,sess1Y+i*4,storeX,storeY-24,C.purple,null,'3,4',800+i*100);
  });

  // Session 2 line
  edgeLine(g,storeX,storeY+24,w*0.22,sess2Y-22,C.green,'arrowGreen',null,1400);
  pkt(g,storeX,storeY+24,w*0.22,sess2Y-22,C.green,700,1500,5,false);
  lbl(g,(storeX+w*0.22)/2,storeY+70,'retrieve relevant memories',C.green,10,1600);

  // Session 2
  rectN(g,w*0.22,sess2Y,250,58,C.green,'Session 2','context injected',1200);
  lbl(g,w*0.22,sess2Y+36,'recalls user prefs ✓',C.dim,9.5,1800);
}

// ── PART 4 ───────────────────────────────────────────────────────────────────

function drawProceduralMemory(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const steps=[
    {x:w*0.1, y:h*0.3, color:C.red,    label:'Failure',   sub:'systematic error'},
    {x:w*0.35,y:h*0.3, color:C.orange, label:'Diagnose',  sub:'root cause'},
    {x:w*0.6, y:h*0.3, color:C.blue,   label:'Encode Rule',sub:'system prompt'},
    {x:w*0.85,y:h*0.3, color:C.green,  label:'Re-eval',   sub:'scores improve'},
  ];
  steps.forEach((s,i)=>{
    hexN(g,s.x,s.y,58,s.color,s.label,s.sub,i*200);
  });
  for(let i=0;i<steps.length-1;i++){
    edgeLine(g,steps[i].x+42,steps[i].y,steps[i+1].x-42,steps[i+1].y,C.border,'arrowDim',null,i*200+300);
    pkt(g,steps[i].x+42,steps[i].y,steps[i+1].x-42,steps[i+1].y,steps[i+1].color,500,i*250+500,5,true);
  }

  // System prompt diff visualization
  const diffY=h*0.56, diffX=40;
  lbl(g,w/2,diffY-16,'System Prompt — Before vs After',C.dim,11,1000);
  const lines=[
    {text:'You are a helpful assistant.',col:C.dim,mark:null},
    {text:'- Answer in paragraph form.',col:C.red,mark:'–'},
    {text:'+ Always use numbered lists for',col:C.green,mark:'+'},
    {text:'  steps when asked how to do X.',col:C.green,mark:null},
  ];
  lines.forEach((line,i)=>{
    const lg=g.append('g').style('opacity',0);
    lg.transition().delay(i*120+1200).duration(400).style('opacity',1);
    lg.append('rect').attr('x',diffX).attr('y',diffY+i*22).attr('width',w-diffX*2).attr('height',22)
      .attr('fill',line.col==='#'?'none':line.col===C.green?C.green+'12':line.col===C.red?C.red+'12':'none');
    if(line.mark){
      lg.append('text').attr('x',diffX+6).attr('y',diffY+i*22+15).attr('fill',line.col)
        .attr('font-size',11).attr('font-family','Courier New').text(line.mark);
    }
    lg.append('text').attr('x',diffX+20).attr('y',diffY+i*22+15).attr('fill',line.col)
      .attr('font-size',10.5).attr('font-family','Courier New').text(line.text);
  });

  // Score improvement
  const scoreY=h*0.88;
  lbl(g,w*0.3,scoreY,'Before: 3.2/5.0',C.red,13,1800);
  lbl(g,w/2,scoreY,'→',C.dim,14,2000);
  lbl(g,w*0.7,scoreY,'After: 4.5/5.0',C.green,13,1800);
}

function drawSharedMemory(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const boardX=w/2, boardY=h*0.5;
  const agentAX=w*0.15, agentAY=h*0.35;
  const agentBX=w*0.85, agentBY=h*0.35;

  // Blackboard
  const bbG=g.append('g').style('opacity',0);
  bbG.transition().delay(0).duration(400).style('opacity',1);
  bbG.append('rect').attr('x',boardX-80).attr('y',boardY-50).attr('width',160).attr('height',100)
    .attr('rx',8).attr('fill',C.yellow+'15').attr('stroke',C.yellow).attr('stroke-width',2);
  bbG.append('text').attr('x',boardX).attr('y',boardY-28).attr('text-anchor','middle')
    .attr('fill',C.yellow).attr('font-size',12).attr('font-family','Courier New').text('Blackboard');
  // State items on blackboard
  const items=['task: step 2/5','status: in-progress','result_A: ready'];
  items.forEach((item,i)=>{
    bbG.append('text').attr('x',boardX-70).attr('y',boardY-4+i*20)
      .attr('fill',C.dim).attr('font-size',9.5).attr('font-family','Courier New').text(item);
  });

  // Agent A
  hexN(g,agentAX,agentAY,60,C.blue,'Agent A','orchestrator',200);
  // Agent B
  hexN(g,agentBX,agentBY,60,C.green,'Agent B','subagent',200);

  // Read/write edges
  edgeLine(g,agentAX+40,agentAY+20,boardX-82,boardY-30,C.blue,'arrowBlue',null,600);
  edgeLine(g,agentBX-40,agentBY+20,boardX+82,boardY-30,C.green,'arrowGreen',null,700);
  edgeLine(g,boardX-82,boardY+10,agentAX+40,agentAY+30,C.blue,null,'4,3',800);
  edgeLine(g,boardX+82,boardY+10,agentBX-40,agentBY+30,C.green,null,'4,3',900);

  lbl(g,agentAX-10,agentAY+80,'write',C.blue,10,900);
  lbl(g,agentBX+10,agentBY+80,'read',C.green,10,900);

  // Packet animations
  pkt(g,agentAX+40,agentAY+20,boardX-82,boardY-30,C.blue,500,1000,4,true);
  pkt(g,boardX+82,boardY+10,agentBX-40,agentBY+30,C.green,500,1200,4,true);

  // Conflict warning
  const conflG=g.append('g').style('opacity',0);
  conflG.transition().delay(1400).duration(500).style('opacity',1);
  conflG.append('rect').attr('x',w/2-95).attr('y',h*0.82).attr('width',190).attr('height',32)
    .attr('rx',6).attr('fill',C.red+'15').attr('stroke',C.red).attr('stroke-width',1.2);
  conflG.append('text').attr('x',w/2).attr('y',h*0.82+20).attr('text-anchor','middle')
    .attr('fill',C.red).attr('font-size',11).attr('font-family','Courier New').text('use versioning to prevent conflicts');
}

function drawMemoryConflicts(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const mems=[
    {label:'prefers bullet points',age:5,ttl:30,col:C.green,status:'valid'},
    {label:'uses VS Code',age:45,ttl:30,col:C.red,status:'expired'},
    {label:'team: 3 engineers',age:12,ttl:90,col:C.yellow,status:'warning'},
    {label:'billing contact: Jane',age:95,ttl:90,col:C.red,status:'expired'},
    {label:'project: API migration',age:3,ttl:30,col:C.green,status:'valid'},
  ];
  const startX=50, rowH=70, barMaxW=w*0.45;

  lbl(g,w*0.1,30,'Memory',C.dim,10,0);
  lbl(g,w*0.55,30,'Age vs TTL',C.dim,10,0);
  lbl(g,w*0.88,30,'Status',C.dim,10,0);

  mems.forEach((m,i)=>{
    const y=60+i*rowH;
    const mg=g.append('g').style('opacity',0);
    mg.transition().delay(i*150+100).duration(400).style('opacity',1);
    // Memory label
    mg.append('text').attr('x',startX).attr('y',y+5).attr('fill',m.col)
      .attr('font-size',11).attr('font-family','Courier New').text(m.label);
    // TTL bar (background)
    const bx=w*0.38, bw=barMaxW;
    mg.append('rect').attr('x',bx).attr('y',y-10).attr('width',bw).attr('height',18)
      .attr('rx',3).attr('fill',C.dim+'15').attr('stroke',C.border).attr('stroke-width',1);
    // Age fill
    const ageFraction=Math.min(m.age/m.ttl,1);
    mg.append('rect').attr('x',bx).attr('y',y-10).attr('width',bw*ageFraction).attr('height',18)
      .attr('rx',3).attr('fill',m.col+'40').attr('stroke','none');
    // Age/TTL labels
    mg.append('text').attr('x',bx+bw+5).attr('y',y+3).attr('fill',C.dim)
      .attr('font-size',9.5).attr('font-family','Courier New').text(`${m.age}d / ${m.ttl}d`);
    // Status badge
    const sx=w*0.85;
    mg.append('rect').attr('x',sx-28).attr('y',y-12).attr('width',72).attr('height',22)
      .attr('rx',999).attr('fill',m.col+'20').attr('stroke',m.col).attr('stroke-width',1);
    mg.append('text').attr('x',sx+8).attr('y',y+3).attr('text-anchor','middle')
      .attr('fill',m.col).attr('font-size',10).attr('font-family','Courier New').text(m.status);
  });

  // TTL clock animation for an expired item
  const clockG=g.append('g').style('opacity',0);
  clockG.transition().delay(1000).duration(500).style('opacity',1);
  lbl(g,w/2,h-22,'expired memories → remove or re-confirm',C.red,11,1200);
}

// ── PART 5 ───────────────────────────────────────────────────────────────────

function drawMemoryStack(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  // Decision flowchart
  const startX=w*0.5, startY=h*0.1;
  diamondN(g,startX,startY,60,C.blue,'Fits in\nwindow?',0);
  // Yes → in-context
  rectN(g,w*0.8,startY,170,56,C.blue,'In-Context','done!',300);
  edgeLine(g,startX+36,startY,w*0.8-45,startY,C.blue,'arrowBlue',null,400);
  lbl(g,(startX+36+w*0.8-45)/2,startY-12,'yes',C.blue,10,500);
  // No → next diamond
  const d2y=startY+120;
  edgeLine(g,startX,startY+36,startX,d2y-36,C.dim,'arrowDim','4,3',500);
  lbl(g,startX+15,(startY+36+d2y-36)/2,'no',C.dim,10,600);
  diamondN(g,startX,d2y,60,C.purple,'Cross\nsession?',300);
  // No → optimize in-context
  rectN(g,w*0.8,d2y,190,56,C.dim,'Optimize\nwindow','eviction rules',600);
  edgeLine(g,startX+36,d2y,w*0.8-45,d2y,C.dim,'arrowDim',null,700);
  lbl(g,(startX+36+w*0.8-45)/2,d2y-12,'no',C.dim,10,750);
  // Yes → next diamond
  const d3y=d2y+120;
  edgeLine(g,startX,d2y+36,startX,d3y-36,C.dim,'arrowDim','4,3',700);
  lbl(g,startX+15,(d2y+36+d3y-36)/2,'no →',C.dim,10,800);
  lbl(g,startX-60,(d2y+36+d3y-36)/2,'yes ↓',C.purple,10,800);
  diamondN(g,startX,d3y,60,C.green,'Semantic\nsearch?',600);
  // No → episodic
  rectN(g,w*0.8,d3y,190,56,C.purple,'Episodic','user prefs',900);
  edgeLine(g,startX+36,d3y,w*0.8-45,d3y,C.purple,'arrowPurple',null,1000);
  lbl(g,(startX+36+w*0.8-45)/2,d3y-12,'no',C.purple,10,1050);
  // Yes → vector store
  const vecY=d3y+100;
  edgeLine(g,startX,d3y+36,startX,vecY-18,C.green,'arrowGreen',null,1100);
  lbl(g,startX-15,(d3y+36+vecY-18)/2,'yes',C.green,10,1150);
  rectN(g,startX,vecY,260,56,C.green,'Vector Store','semantic index',1200);
}

function drawPrivacyMemory(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const panelX=w*0.5, panelY=h*0.12;
  // Dashboard panel
  rectN(g,panelX,panelY,w*0.85,h*0.60,C.orange,'Your Memory Dashboard',null,0);
  lbl(g,panelX,panelY-h*0.14,'User-facing memory control',C.dim,11,100);

  const entries=[
    {mem:'prefers bullet points',age:'3 days ago',deletable:true},
    {mem:'team size: 4 engineers',age:'12 days ago',deletable:true},
    {mem:'project: auth migration',age:'5 days ago',deletable:true},
    {mem:'timezone: UTC+2',age:'30 days ago',deletable:true},
  ];
  const entryStartY=panelY-h*0.08;
  const entrySpacing=Math.max(42,38);// Ensure minimum spacing to prevent overlap
  entries.forEach((e,i)=>{
    const ey=entryStartY+i*entrySpacing;
    const eg=g.append('g').style('opacity',0);
    eg.transition().delay(i*150+200).duration(400).style('opacity',1);
    eg.append('rect').attr('x',panelX-w*0.39).attr('y',ey-16).attr('width',w*0.78).attr('height',36)
      .attr('rx',5).attr('fill',C.orange+'10').attr('stroke',C.border).attr('stroke-width',1);
    eg.append('text').attr('x',panelX-w*0.36).attr('y',ey+6).attr('fill',C.text)
      .attr('font-size',11).attr('font-family','Courier New').attr('dominant-baseline','central').text(e.mem);
    eg.append('text').attr('x',panelX+w*0.1).attr('y',ey+6).attr('fill',C.dim)
      .attr('font-size',10).attr('font-family','Courier New').attr('dominant-baseline','central').text(e.age);
    // Delete button
    const db=eg.append('g').style('cursor','default');
    db.append('rect').attr('x',panelX+w*0.32).attr('y',ey-11).attr('width',42).attr('height',22)
      .attr('rx',4).attr('fill',C.red+'15').attr('stroke',C.red).attr('stroke-width',1);
    db.append('text').attr('x',panelX+w*0.32+21).attr('y',ey+6).attr('text-anchor','middle')
      .attr('dominant-baseline','central').attr('fill',C.red).attr('font-size',10).attr('font-family','Courier New').text('delete');
  });
  // GDPR badge
  const badgeG=g.append('g').style('opacity',0);
  badgeG.transition().delay(1000).duration(500).style('opacity',1);
  badgeG.append('rect').attr('x',panelX-80).attr('y',h-60).attr('width',160).attr('height',30)
    .attr('rx',15).attr('fill',C.blue+'15').attr('stroke',C.blue).attr('stroke-width',1);
  badgeG.append('text').attr('x',panelX).attr('y',h-40).attr('text-anchor','middle')
    .attr('fill',C.blue).attr('font-size',10.5).attr('font-family','Courier New').text('GDPR: right to access + delete');
}

function drawEightRules(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node()); const g=svg.append('g');
  const rules=[
    {n:'①',text:'Start in-context first',color:C.orange},
    {n:'②',text:'Design eviction policies early',color:C.blue},
    {n:'③',text:'TTL everything',color:C.red},
    {n:'④',text:'Give users control',color:C.green},
    {n:'⑤',text:'Separate memory by user',color:C.purple},
    {n:'⑥',text:'Procedural beats episodic for bugs',color:C.orange},
    {n:'⑦',text:'Log every write',color:C.yellow},
    {n:'⑧',text:'Test memory paths like code paths',color:C.blue},
  ];
  const cols=2, rows=4;
  const cw=w/cols, rh=(h-60)/rows;
  rules.forEach((r,i)=>{
    const col=i%cols, row=Math.floor(i/cols);
    const rx=cw*col+cw*0.5, ry=rh*row+rh*0.5+30;
    const rg=g.append('g').style('opacity',0);
    rg.transition().delay(i*120+100).duration(400).style('opacity',1);
    rg.append('rect').attr('x',cw*col+10).attr('y',ry-28).attr('width',cw-20).attr('height',50)
      .attr('rx',6).attr('fill',r.color+'12').attr('stroke',r.color).attr('stroke-width',1.2);
    rg.append('text').attr('x',cw*col+28).attr('y',ry-5).attr('fill',r.color)
      .attr('font-size',18).attr('font-family','Courier New').text(r.n);
    rg.append('text').attr('x',cw*col+52).attr('y',ry-5).attr('fill',C.text)
      .attr('font-size',11).attr('font-family','Courier New').text(r.text);
  });
}

// ── HERO BACKGROUND ───────────────────────────────────────────────────────────

const scenes = [drawStatelessAgent,drawFourRings,drawMemoryMindset,drawContextWindow,drawHistoryStrategies,drawStructuredState,drawVectorRetrieval,drawGoodRetrievals,drawEpisodicMemory,drawProceduralMemory,drawSharedMemory,drawMemoryConflicts,drawMemoryStack,drawPrivacyMemory,drawEightRules];
