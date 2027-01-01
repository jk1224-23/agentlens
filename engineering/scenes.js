function s0(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Two disciplines are merging',C.text,15,0);
  const r=Math.min(w,h)*0.22;
  const lc=svg.append('circle').attr('cx',cx-r*1.6).attr('cy',cy).attr('r',r)
    .attr('fill',C.blue+'20').attr('stroke',C.blue).attr('stroke-width',1.5).style('opacity',0);
  lc.transition().delay(100).duration(300).style('opacity',1)
    .transition().duration(900).attr('cx',cx-r*0.55);
  const rc=svg.append('circle').attr('cx',cx+r*1.6).attr('cy',cy).attr('r',r)
    .attr('fill',C.green+'20').attr('stroke',C.green).attr('stroke-width',1.5).style('opacity',0);
  rc.transition().delay(100).duration(300).style('opacity',1)
    .transition().duration(900).attr('cx',cx+r*0.55);
  // Mark Venn diagram labels as non-autofit (positioned for layout, not shape fit)
  lbl(svg,cx-r*0.55,cy-10,'Product',C.blue,12,1100,true);
  lbl(svg,cx-r*0.55,cy+8,'Eng',C.blue,12,1100,true);
  lbl(svg,cx+r*0.55,cy-10,'Data',C.green,12,1100,true);
  lbl(svg,cx+r*0.55,cy+8,'Science',C.green,12,1100,true);
  const centerLabelSize=responsiveFontSize(11,10,12);
  const ot=svg.append('text').attr('x',cx).attr('y',cy-7).attr('text-anchor','middle')
    .attr('fill',C.purple).attr('font-size',centerLabelSize).attr('font-family','Courier New').attr('font-weight','bold')
    .style('opacity',0).text('Agent');
  ot.transition().delay(1200).duration(500).style('opacity',1);
  const ot2=svg.append('text').attr('x',cx).attr('y',cy+9).attr('text-anchor','middle')
    .attr('fill',C.purple).attr('font-size',centerLabelSize).attr('font-family','Courier New').attr('font-weight','bold')
    .style('opacity',0).text('Engineering');
  ot2.transition().delay(1200).duration(500).style('opacity',1);
  const orbitPkt=svg.append('circle').attr('cx',cx).attr('cy',cy).attr('r',5)
    .attr('fill',C.purple).attr('filter','url(#glow)').style('opacity',0);
  orbitPkt.transition().delay(1400).duration(400).style('opacity',1);
  let angle=0;
  const orbitR=r*0.35;
  const id=setInterval(()=>{
    angle+=0.05;
    orbitPkt.attr('cx',cx+orbitR*Math.cos(angle)).attr('cy',cy+orbitR*Math.sin(angle));
  },16);
  timers.push(id);
  lbl(svg,cx,cy+r+40,'overlap: the new craft',C.dim,12,1500);
}

// ── s1: What is Agent Engineering? ───────────────────────────────────────────
function s1(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'What is Agent Engineering?',C.text,15,0);
  const llmX=cx+90,llmY=cy;
  hexN(svg,llmX,llmY,56,C.purple,'LLM','Runtime',100);
  const pulse=svg.append('circle').attr('cx',llmX).attr('cy',llmY).attr('r',46)
    .attr('fill','none').attr('stroke',C.purple).attr('stroke-width',1).style('opacity',.5);
  function doPulse(){
    pulse.attr('r',46).style('opacity',.5)
      .transition().duration(1100).attr('r',80).style('opacity',0)
      .on('end',()=>{const t=setTimeout(doPulse,300);timers.push(t);});
  }
  doPulse();
  const cards=[
    {y:cy-90,color:C.blue,label:'Instructions'},
    {y:cy,color:C.orange,label:'Skills'},
    {y:cy+90,color:C.purple,label:'Hooks'},
  ];
  const cardX=cx-90;
  cards.forEach((c,i)=>{
    rectN(svg,cardX,c.y,140,46,c.color,c.label,null,i*150+200);
    const dx=llmX-cardX,dy=llmY-c.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    edgeLine(svg,cardX+60*nx,c.y+60*ny,llmX-46*nx,llmY-46*ny,c.color,'arrowBlue',null,i*150+400);
    pkt(svg,cardX+60*nx,c.y+60*ny,llmX-46*nx,llmY-46*ny,c.color,600,i*200+600);
  });
}

// ── s2: The Engineering Mindset ───────────────────────────────────────────────
function s2(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'The Engineering Mindset Shift',C.text,15,0);
  const rows=[['code','prompt'],['unit tests','evals'],['logs','traces'],['config','instructions'],['API','tools']];
  const lx=cx-115,rx=cx+115,startY=cy-80,rowH=38;
  lbl(svg,lx,startY-20,'Traditional',C.dim,12,100);
  lbl(svg,rx,startY-20,'Agent Eng',C.dim,12,100);
  rows.forEach(([left,right],i)=>{
    const y=startY+i*rowH;
    rectN(svg,lx,y,130,36,C.blue,left,null,i*100+200);
    lbl(svg,cx,y+5,'→',C.dim,15,i*100+250);
    rectN(svg,rx,y,130,36,C.orange,right,null,i*100+300);
    pkt(svg,lx+55,y,rx-55,y,C.yellow,550,i*150+500);
  });
}

// ── s3: The Agent Engineering Stack ──────────────────────────────────────────
function s3(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'The Agent Engineering Stack',C.text,15,0);
  const layers=[
    {color:C.blue,label:'Instructions'},
    {color:C.orange,label:'Skills'},
    {color:C.yellow,label:'Hooks'},
    {color:C.green,label:'Memory'},
    {color:C.red,label:'Guardrails'},
  ];
  const lw=Math.min(w*0.78,360),lh=44,gap=6,startY=cy-120;
  layers.forEach((l,i)=>{
    const y=startY+i*(lh+gap);
    rectN(svg,cx,y,lw+20,lh+10,l.color,l.label,null,i*120+100);
    if(i<layers.length-1){
      edgeLine(svg,cx,y+lh/2,cx,y+lh/2+gap,l.color,'arrowBlue',null,i*120+300);
    }
  });
  function flowDown(){
    layers.forEach((l,i)=>{
      if(i<layers.length-1){
        const y=startY+i*(lh+gap);
        const t=setTimeout(()=>pkt(svg,cx,y,cx,y+lh/2+gap,l.color,300,0,5,false),i*360+200);
        timers.push(t);
      }
    });
    const t=setTimeout(flowDown,layers.length*360+700);
    timers.push(t);
  }
  flowDown();
}

// ── s4: Writing Instructions ──────────────────────────────────────────────────
function s4(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Writing Instructions',C.text,15,0);
  const bw=Math.min(w*0.78,360),bh=Math.min(h*0.52,260),bx=cx-bw/2,by=cy-bh/2+8;
  const outer=svg.append('rect').attr('x',bx).attr('y',by).attr('width',bw).attr('height',bh)
    .attr('rx',8).attr('fill','none').attr('stroke',C.purple).attr('stroke-width',2).style('opacity',0);
  outer.transition().delay(100).duration(400).style('opacity',1);
  function pulseOuter(){
    outer.transition().duration(1000).attr('stroke-width',3).style('opacity',.5)
      .transition().duration(1000).attr('stroke-width',2).style('opacity',1)
      .on('end',()=>{const t=setTimeout(pulseOuter,600);timers.push(t);});
  }
  setTimeout(pulseOuter,500);
  const qw=bw/2,qh=bh/2;
  const quads=[
    {x:bx+qw/2,y:by+qh/2,label:'Persona',color:C.blue,delay:200},
    {x:bx+qw+qw/2,y:by+qh/2,label:'Rules',color:C.red,delay:400},
    {x:bx+qw/2,y:by+qh+qh/2,label:'Examples',color:C.orange,delay:600},
    {x:bx+qw+qw/2,y:by+qh+qh/2,label:'Format',color:C.green,delay:800},
  ];
  edgeLine(svg,bx,by+qh,bx+bw,by+qh,C.border,null,null,200);
  edgeLine(svg,bx+qw,by,bx+qw,by+bh,C.border,null,null,200);
  quads.forEach(q=>{
    svg.append('rect').attr('x',q.x-qw/2+3).attr('y',q.y-qh/2+3).attr('width',qw-6).attr('height',qh-6)
      .attr('rx',4).attr('fill',q.color+'10').style('opacity',0)
      .transition().delay(q.delay).duration(400).style('opacity',1);
    const quadSize=responsiveFontSize(11,10,12);
    lbl(svg,q.x,q.y,q.label,q.color,quadSize,q.delay);
  });
  const patternSize=responsiveFontSize(11,10,12);
  lbl(svg,cx,by+bh+28,'"persona · rules · examples · format"',C.dim,patternSize,1100);
}

// ── s5: Writing Skills ────────────────────────────────────────────────────────
function s5(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Writing Skills (Tools)',C.text,15,0);
  const tcx=cx-120,tcy=cy+10;
  // Rect sized to fit 3 rows at 12px font with 26px row spacing
  const tW=160,tH=120;
  const g=svg.append('g').style('opacity',0);
  g.transition().delay(100).duration(400).style('opacity',1);
  g.append('rect').attr('x',tcx-tW/2).attr('y',tcy-tH/2).attr('width',tW).attr('height',tH)
    .attr('rx',8).attr('fill',C.orange+'18').attr('stroke',C.orange).attr('stroke-width',1.5);
  // "Tool Card" label sits in the top bar of the rect, not overlapping field rows
  g.append('text').attr('x',tcx).attr('y',tcy-tH/2+18).attr('text-anchor','middle')
    .attr('fill',C.orange).attr('font-size',13).attr('font-family','Courier New').style('opacity',0)
    .transition().delay(100).duration(400).style('opacity',1).text('Tool Card');
  g.append('line').attr('x1',tcx-tW/2+6).attr('y1',tcy-tH/2+26).attr('x2',tcx+tW/2-6).attr('y2',tcy-tH/2+26)
    .attr('stroke',C.orange).attr('stroke-width',.5).attr('opacity',.3);
  // Field rows — 26px spacing, start below the title bar
  [['name:','search_web'],['description:','when to use...'],['schema:','{query:string}']].forEach(([k,v],i)=>{
    lbl(svg,tcx-22,tcy-tH/2+46+i*26,k,C.orange,12,200+i*100);
    lbl(svg,tcx+34,tcy-tH/2+46+i*26,v,C.dim,12,200+i*100);
  });
  const ax=cx+52,rtx=cx+130,tx=cx+195;
  hexN(svg,ax,cy-55,48,C.blue,'Agent',null,400);
  rectN(svg,rtx,cy,100,42,C.dim,'Runtime',null,550);
  hexN(svg,tx,cy+55,48,C.orange,'Tool',null,700);
  edgeLine(svg,ax+14,cy-28,rtx-40,cy,C.blue,'arrowBlue',null,800);
  edgeLine(svg,rtx+40,cy,tx-14,cy+28,C.orange,'arrowOrange',null,900);
  edgeLine(svg,tx-14,cy+28,rtx+40,cy,C.green,'arrowGreen',null,1000);
  function cycle(){
    pkt(svg,ax+14,cy-28,rtx-40,cy,C.blue,380,0,5,false);
    const t1=setTimeout(()=>pkt(svg,rtx+40,cy,tx-14,cy+28,C.orange,380,0,5,false),450);
    const t2=setTimeout(()=>pkt(svg,tx-14,cy+28,rtx+40,cy,C.green,380,0,5,false),900);
    const t3=setTimeout(cycle,1800);
    timers.push(t1,t2,t3);
  }
  cycle();
}

// ── s6: Writing Hooks ─────────────────────────────────────────────────────────
function s6(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Writing Hooks',C.text,15,0);
  const sp=95;
  const nx=[cx-sp*2,cx-sp,cx,cx+sp,cx+sp*2];
  hexN(svg,nx[0],cy,48,C.blue,'Agent',null,0);
  diamondN(svg,nx[1],cy,55,C.yellow,'pre-hook',100);
  hexN(svg,nx[2],cy,48,C.orange,'Tool',null,200);
  diamondN(svg,nx[3],cy,55,C.yellow,'post-hook',300);
  hexN(svg,nx[4],cy,48,C.blue,'Agent',null,400);
  edgeLine(svg,nx[0]+28,cy,nx[1]-22,cy,C.yellow,'arrowYellow',null,500);
  edgeLine(svg,nx[1]+22,cy,nx[2]-28,cy,C.yellow,'arrowYellow',null,560);
  edgeLine(svg,nx[2]+28,cy,nx[3]-22,cy,C.yellow,'arrowYellow',null,620);
  edgeLine(svg,nx[3]+22,cy,nx[4]-28,cy,C.yellow,'arrowYellow',null,680);
  const rejX=nx[1],rejY=cy+75;
  edgeLine(svg,nx[1],cy+22,rejX,rejY,C.red,'arrowRed',null,800);
  rectN(svg,rejX,rejY+18,130,40,C.red,'reject',null,900);
  lbl(svg,nx[1],cy-46,'validate · log · rate-limit',C.dim,12,600);
  lbl(svg,nx[3],cy-46,'sanitize · cost · PII',C.dim,12,700);
  function flowMain(){
    pkt(svg,nx[0]+28,cy,nx[1]-22,cy,C.yellow,320,0,5,false);
    [1,2,3].forEach((k,i)=>{
      const t=setTimeout(()=>pkt(svg,nx[k]+22,cy,nx[k+1]-(k===3?28:22),cy,C.yellow,320,0,5,false),(i+1)*380);
      timers.push(t);
    });
    const loop=setTimeout(flowMain,2600);
    timers.push(loop);
  }
  flowMain();
  function flowReject(){
    const t=setTimeout(()=>{
      pkt(svg,nx[0]+28,cy,nx[1]-22,cy,C.yellow,320,0,5,false);
      const t2=setTimeout(()=>pkt(svg,nx[1],cy+22,rejX,rejY,C.red,320,0,5,false),400);
      timers.push(t2);
    },3400);
    const loop=setTimeout(flowReject,6000);
    timers.push(t,loop);
  }
  flowReject();
}

// ── s7: Memory Types ──────────────────────────────────────────────────────────
function s7(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Memory Types',C.text,15,0);
  const rings=[
    {r:36,color:C.blue,label:'In-Context',    angle:-40},
    {r:72,color:C.green,label:'Vector Store',  angle: 25},
    {r:110,color:C.purple,label:'Episodic',    angle:-55},
    {r:148,color:C.orange,label:'Procedural',  angle: 45},
  ];
  rings.forEach((ring,i)=>{
    svg.append('circle').attr('cx',cx).attr('cy',cy).attr('r',ring.r)
      .attr('fill',ring.color+(i===0?'20':'08')).attr('stroke',ring.color).attr('stroke-width',1.5)
      .attr('stroke-dasharray',i===0?null:'4,3').style('opacity',0)
      .transition().delay(i*200+100).duration(400).style('opacity',1);
    // Place label at angle around ring, then draw connector line
    const rad=ring.angle*Math.PI/180;
    const anchorX=cx+ring.r*Math.cos(rad);
    const anchorY=cy+ring.r*Math.sin(rad);
    const labelX=cx+ring.r+60;
    const labelY=cy+ring.angle*1.8;
    const g=svg.append('g').style('opacity',0);
    g.transition().delay(i*200+200).duration(400).style('opacity',1);
    g.append('line').attr('x1',anchorX).attr('y1',anchorY).attr('x2',labelX-4).attr('y2',labelY)
      .attr('stroke',ring.color).attr('stroke-width',1).style('opacity',.4);
    const ringLabelSize=responsiveFontSize(11,10,13);
    g.append('text').attr('x',labelX).attr('y',labelY+4)
      .attr('fill',ring.color).attr('font-size',ringLabelSize)
      .attr('font-family','Courier New').text(ring.label);
  });
  const centerSize=responsiveFontSize(12,11,13);
  lbl(svg,cx,cy+4,'LLM',C.purple,centerSize,100);
  let pktAngle=0;
  function radialPkt(){
    const ri=Math.floor(Math.random()*3)+1;
    const ring=rings[ri];
    const angle=Math.random()*Math.PI*2;
    const x1=cx+ring.r*Math.cos(angle),y1=cy+ring.r*Math.sin(angle);
    const x2=cx+rings[0].r*0.6*Math.cos(angle),y2=cy+rings[0].r*0.6*Math.sin(angle);
    pkt(svg,x1,y1,x2,y2,ring.color,500,0,4,false);
    const t=setTimeout(radialPkt,450);
    timers.push(t);
  }
  const t=setTimeout(radialPkt,900);
  timers.push(t);
}

// ── s8: Testing Agents ────────────────────────────────────────────────────────
function s8(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Testing Agents',C.text,15,0);
  const apex={x:cx,y:cy-100};
  const mid={xl:cx-95,xr:cx+95,y:cy+10};
  const low={xl:cx-150,xr:cx+150,y:cy+80};
  const base={xl:cx-165,xr:cx+165,y:cy+135};
  svg.append('polygon').attr('points',`${apex.x},${apex.y} ${mid.xl},${mid.y} ${mid.xr},${mid.y}`)
    .attr('fill',C.red+'18').attr('stroke',C.red).attr('stroke-width',1.5).style('opacity',0)
    .transition().delay(100).duration(400).style('opacity',1);
  lbl(svg,cx,(apex.y+mid.y)/2+4,'Evals',C.red,11,200);
  svg.append('polygon').attr('points',`${mid.xl},${mid.y} ${low.xl},${low.y} ${low.xr},${low.y} ${mid.xr},${mid.y}`)
    .attr('fill',C.blue+'18').attr('stroke',C.blue).attr('stroke-width',1.5).style('opacity',0)
    .transition().delay(300).duration(400).style('opacity',1);
  lbl(svg,cx,(mid.y+low.y)/2+4,'Integration Tests',C.blue,12,400);
  svg.append('polygon').attr('points',`${low.xl},${low.y} ${base.xl},${base.y} ${base.xr},${base.y} ${low.xr},${low.y}`)
    .attr('fill',C.green+'18').attr('stroke',C.green).attr('stroke-width',1.5).style('opacity',0)
    .transition().delay(500).duration(400).style('opacity',1);
  lbl(svg,cx,(low.y+base.y)/2+4,'Tool Unit Tests',C.green,12,600);
  lbl(svg,cx-175,apex.y-4,'narrow',C.dim,12,700);
  lbl(svg,cx-175,base.y+4,'wide',C.dim,12,800);
  function bounce(){
    pkt(svg,cx,base.y,cx,apex.y,C.yellow,1100,0,5,false);
    const t=setTimeout(bounce,1900);
    timers.push(t);
  }
  bounce();
}

// ── s9: The Lifecycle ─────────────────────────────────────────────────────────
function s9(svg,w,h){
  const cx=w/2,cy=h/2+8;
  lbl(svg,cx,42,'The Agent Engineering Loop',C.text,15,0);
  const R=Math.min(w,h)*0.29;
  const nodes=[
    {label:'Build',color:C.green,angle:-90},
    {label:'Test',color:C.red,angle:-18},
    {label:'Ship',color:C.blue,angle:54},
    {label:'Observe',color:C.purple,angle:126},
    {label:'Refine',color:C.orange,angle:198},
  ];
  nodes.forEach((n,i)=>{
    const rad=n.angle*Math.PI/180;
    n.x=cx+R*Math.cos(rad);
    n.y=cy+R*Math.sin(rad);
    hexN(svg,n.x,n.y,42,n.color,n.label,null,i*120+100);
  });
  nodes.forEach((n,i)=>{
    const next=nodes[(i+1)%nodes.length];
    const dx=next.x-n.x,dy=next.y-n.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    arcPath(svg,n.x+32*nx,n.y+32*ny,next.x-32*nx,next.y-32*ny,n.color,'arrowBlue',i*120+600);
  });
  lbl(svg,cx,cy-6,'The Agent',C.dim,12,900);
  lbl(svg,cx,cy+8,'Engineering Loop',C.dim,12,900);
  let pktIdx=0;
  function cyclePkt(){
    const n=nodes[pktIdx%nodes.length];
    const next=nodes[(pktIdx+1)%nodes.length];
    pkt(svg,n.x,n.y,next.x,next.y,n.color,550,0,5,false);
    pktIdx++;
    const t=setTimeout(cyclePkt,660);
    timers.push(t);
  }
  const t=setTimeout(cyclePkt,1200);
  timers.push(t);
}

// ── s10: Shipping Agents ──────────────────────────────────────────────────────
function s10(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Shipping Agents',C.text,15,0);
  const stages=[
    {x:cx-195,color:C.blue,label:'Dev'},
    {x:cx-95,color:C.green,label:'Staging'},
    {x:cx+10,color:C.yellow,label:'Canary 10%'},
  ];
  stages.forEach((s,i)=>{
    rectN(svg,s.x,cy,110,48,s.color,s.label,null,i*140+100);
    if(i<stages.length-1){
      edgeLine(svg,s.x+44,cy,stages[i+1].x-44,cy,C.dim,'arrowDim',null,i*140+300);
    }
  });
  const gx=cx+110,gy=cy;
  diamondN(svg,gx,gy,50,C.purple,'eval',400);
  lbl(svg,gx,gy+26,'gate',C.purple,12,450);
  edgeLine(svg,stages[2].x+44,cy,gx-23,cy,C.yellow,'arrowYellow',null,550);
  const prodX=cx+200;
  rectN(svg,prodX,cy,110,48,C.orange,'Prod 100%',null,600);
  edgeLine(svg,gx+23,cy,prodX-42,cy,C.green,'arrowGreen',null,700);
  lbl(svg,cx+155,cy-26,'pass',C.green,12,800);
  edgeLine(svg,gx,gy+23,gx,cy+72,C.red,null,null,900);
  edgeLine(svg,gx,cy+72,stages[1].x,cy+72,C.red,'arrowRed','4,3',1000);
  edgeLine(svg,stages[1].x,cy+72,stages[1].x,cy+20,C.red,'arrowRed','4,3',1100);
  lbl(svg,cx-30,cy+88,'rollback',C.red,12,1200);
  function happyPath(){
    pkt(svg,stages[0].x+44,cy,stages[1].x-44,cy,C.blue,360,0,5,false);
    const t1=setTimeout(()=>pkt(svg,stages[1].x+44,cy,stages[2].x-44,cy,C.green,360,0,5,false),450);
    const t2=setTimeout(()=>pkt(svg,stages[2].x+44,cy,gx-23,cy,C.yellow,360,0,5,false),900);
    const t3=setTimeout(()=>pkt(svg,gx+23,cy,prodX-42,cy,C.orange,360,0,5,false),1350);
    const loop=setTimeout(happyPath,2800);
    timers.push(t1,t2,t3,loop);
  }
  happyPath();
}

// ── s11: Observing Agents ─────────────────────────────────────────────────────
function s11(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Observing Agents',C.text,15,0);
  const pw=Math.min(w*0.41,190),ph=Math.min(h*0.37,172),gap=14;
  const panels=[
    {x:cx-pw/2-gap/2,y:cy-ph/2-gap/2,label:'Traces'},
    {x:cx+pw/2+gap/2,y:cy-ph/2-gap/2,label:'Metrics'},
    {x:cx-pw/2-gap/2,y:cy+ph/2+gap/2,label:'Trends'},
    {x:cx+pw/2+gap/2,y:cy+ph/2+gap/2,label:'Feedback'},
  ];
  panels.forEach((p,i)=>{
    svg.append('rect').attr('x',p.x-pw/2).attr('y',p.y-ph/2).attr('width',pw).attr('height',ph)
      .attr('rx',6).attr('fill',C.bg2).attr('stroke',C.border).attr('stroke-width',1).style('opacity',0)
      .transition().delay(i*150+100).duration(400).style('opacity',1);
    lbl(svg,p.x,p.y-ph/2+14,p.label,C.dim,12,i*150+200);
  });
  // panel 0: trace tree
  const tp=panels[0];
  rectN(svg,tp.x,tp.y-18,80,28,C.blue,'LLM Call',null,300);
  rectN(svg,tp.x-28,tp.y+18,70,26,C.orange,'search',null,400);
  rectN(svg,tp.x+28,tp.y+18,70,26,C.orange,'read',null,500);
  edgeLine(svg,tp.x,tp.y-8,tp.x-28,tp.y+9,C.border,null,null,500);
  edgeLine(svg,tp.x,tp.y-8,tp.x+28,tp.y+9,C.border,null,null,600);
  // panel 1: bar chart
  const bp=panels[1];
  [0.75,0.45,0.88,0.62].forEach((v,i)=>{
    const bw2=16,bh2=v*(ph-38),bx=bp.x-28+i*20,bot=bp.y+ph/2-12;
    svg.append('rect').attr('x',bx).attr('y',bot).attr('width',bw2).attr('height',0)
      .attr('rx',2).attr('fill',[C.blue,C.green,C.red,C.orange][i]+'55')
      .attr('stroke',[C.blue,C.green,C.red,C.orange][i]).attr('stroke-width',1).style('opacity',0)
      .transition().delay(420+i*100).duration(300).style('opacity',1)
      .transition().duration(450).attr('y',bot-bh2).attr('height',bh2);
  });
  // panel 2: sparkline
  const sp=panels[2];
  const pts=[0.4,0.55,0.42,0.68,0.6,0.78,0.72,0.82,0.76,0.88,0.85,0.93];
  const spW=pw-22,spH=ph-36;
  const spPts=pts.map((v,i)=>`${sp.x-spW/2+i*(spW/11)},${sp.y+ph/2-14-v*spH}`).join(' ');
  svg.append('polyline').attr('points',spPts).attr('fill','none')
    .attr('stroke',C.green).attr('stroke-width',1.5).style('opacity',0)
    .transition().delay(650).duration(500).style('opacity',1);
  // panel 3: feedback
  const fp=panels[3];
  svg.append('text').attr('x',fp.x).attr('y',fp.y-4).attr('text-anchor','middle')
    .attr('fill',C.green).attr('font-size',15).attr('font-family','Courier New').style('opacity',0).text('👍 87%')
    .transition().delay(800).duration(400).style('opacity',1);
  svg.append('text').attr('x',fp.x).attr('y',fp.y+18).attr('text-anchor','middle')
    .attr('fill',C.red).attr('font-size',13).attr('font-family','Courier New').style('opacity',0).text('👎 13%')
    .transition().delay(950).duration(400).style('opacity',1);
  let pi=0;
  function movePkt(){
    const from=panels[pi%4],to=panels[(pi+1)%4];
    pkt(svg,from.x,from.y,to.x,to.y,C.blue,550,0,5,false);
    pi++;
    const t=setTimeout(movePkt,750);
    timers.push(t);
  }
  const t=setTimeout(movePkt,1200);
  timers.push(t);
}

// ── s12: Refining Agents ──────────────────────────────────────────────────────
function s12(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Refining Agents',C.text,15,0);
  const R=Math.min(w,h)*0.26;
  const nodes=[
    {label:'Observe',color:C.purple,angle:-90},
    {label:'Hypothesize',color:C.yellow,angle:0},
    {label:'Eval',color:C.red,angle:90},
    {label:'Ship',color:C.blue,angle:180},
  ];
  nodes.forEach((n,i)=>{
    const rad=n.angle*Math.PI/180;
    n.x=cx+R*Math.cos(rad);
    n.y=cy+R*Math.sin(rad);
    hexN(svg,n.x,n.y,44,n.color,n.label,null,i*120+100);
  });
  nodes.forEach((n,i)=>{
    const next=nodes[(i+1)%nodes.length];
    const dx=next.x-n.x,dy=next.y-n.y,len=Math.sqrt(dx*dx+dy*dy);
    const nx=dx/len,ny=dy/len;
    arcPath(svg,n.x+30*nx,n.y+30*ny,next.x-30*nx,next.y-30*ny,n.color,'arrowBlue',i*120+500);
  });
  const scores=['+0.3','→ +0.7','→ +1.2'];
  let si=0;
  const scoreTxt=svg.append('text').attr('x',cx).attr('y',cy+6).attr('text-anchor','middle')
    .attr('fill',C.green).attr('font-size',13).attr('font-family','Courier New').style('opacity',0).text('Δ score');
  scoreTxt.transition().delay(900).duration(400).style('opacity',1);
  const id=setInterval(()=>{scoreTxt.text('Δ '+scores[si%scores.length]);si++;},2100);
  timers.push(id);
  let pktIdx=0;
  function cyclePkt(){
    const n=nodes[pktIdx%nodes.length],next=nodes[(pktIdx+1)%nodes.length];
    pkt(svg,n.x,n.y,next.x,next.y,n.color,480,0,5,false);
    pktIdx++;
    const t=setTimeout(cyclePkt,580);
    timers.push(t);
  }
  const t=setTimeout(cyclePkt,1100);
  timers.push(t);
}

// ── s13: Guardrails ───────────────────────────────────────────────────────────
function s13(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'Guardrails',C.text,15,0);
  rectN(svg,cx,cy-105,200,40,C.red,'Input Guardrail',null,100);
  hexN(svg,cx,cy,52,C.blue,'Agent LLM',null,300);
  rectN(svg,cx,cy+105,200,40,C.red,'Output Guardrail',null,500);
  edgeLine(svg,cx,cy-85,cx,cy-52,C.dim,'arrowDim',null,700);
  edgeLine(svg,cx,cy+52,cx,cy+85,C.dim,'arrowDim',null,800);
  lbl(svg,cx+120,cy-105,'validates input',C.dim,12,900);
  lbl(svg,cx+120,cy+105,'checks output',C.dim,12,1000);
  function flow(){
    pkt(svg,cx,cy-145,cx,cy-85,C.blue,380,0,5,false);
    const t1=setTimeout(()=>pkt(svg,cx,cy-85,cx,cy-52,C.blue,320,0,5,false),450);
    const t2=setTimeout(()=>pkt(svg,cx,cy+52,cx,cy+85,C.green,320,0,5,false),950);
    const t3=setTimeout(()=>pkt(svg,cx,cy+85,cx,cy+145,C.green,380,0,5,false),1280);
    const loop=setTimeout(flow,2600);
    timers.push(t1,t2,t3,loop);
  }
  flow();
  function reject(){
    const t=setTimeout(()=>{
      pkt(svg,cx,cy-145,cx,cy-85,C.red,380,0,5,false);
      const t2=setTimeout(()=>pkt(svg,cx,cy-85,cx-130,cy-85,C.red,400,0,5,false),450);
      timers.push(t2);
    },3200);
    const loop=setTimeout(reject,5500);
    timers.push(t,loop);
  }
  reject();
}

// ── s14: 8 Thumb Rules ────────────────────────────────────────────────────────
function s14(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,'8 Thumb Rules',C.text,15,0);
  const rules=[
    {n:'1',label:'Start simple',color:C.blue},
    {n:'2',label:'Measure first',color:C.green},
    {n:'3',label:'One skill/job',color:C.orange},
    {n:'4',label:'Worst-case',color:C.purple},
    {n:'5',label:'Gate irrev.',color:C.red},
    {n:'6',label:'Budget tokens',color:C.yellow},
    {n:'7',label:'Version all',color:C.blue},
    {n:'8',label:'Evals=product',color:C.green},
  ];
  const cols=4,cw=Math.min(w*0.8/cols,115),rowY=[cy-58,cy+58];
  const startX=cx-(cols-1)*cw/2;
  rules.forEach((r,i)=>{
    const col=i%cols,row=Math.floor(i/cols);
    const x=startX+col*cw,y=rowY[row];
    hexN(svg,x,y,42,r.color,r.n,null,i*90+100);
    lbl(svg,x,y+44,r.label,r.color,12,i*90+280);
  });
  let pktIdx=0;
  function seqPkt(){
    const i=pktIdx%rules.length;
    const ni=(pktIdx+1)%rules.length;
    const col=i%cols,row=Math.floor(i/cols);
    const ncol=ni%cols,nrow=Math.floor(ni/cols);
    const x=startX+col*cw,y=rowY[row];
    const nx2=startX+ncol*cw,ny2=rowY[nrow];
    pkt(svg,x,y,nx2,ny2,rules[i].color,400,0,4,false);
    pktIdx++;
    const t=setTimeout(seqPkt,500);
    timers.push(t);
  }
  const t=setTimeout(seqPkt,1000);
  timers.push(t);
}

// ── s15: What's Next ──────────────────────────────────────────────────────────
function s15(svg,w,h){
  const cx=w/2,cy=h/2;
  lbl(svg,cx,42,"What's Next?",C.text,15,0);
  rectN(svg,cx-120,cy-10,200,120,C.blue,'Agent Engineering',null,100);
  lbl(svg,cx-120,cy+18,'Build · Test · Ship',C.dim,12,300);
  lbl(svg,cx-120,cy+31,'Observe · Refine',C.dim,12,300);
  rectN(svg,cx+120,cy-10,200,120,C.purple,'Orchestration',null,400);
  lbl(svg,cx+120,cy+18,'Patterns',C.purple,12,500);
  lbl(svg,cx+120,cy+34,'10 multi-agent patterns',C.dim,12,550);
  edgeLine(svg,cx-18,cy-10,cx+18,cy-10,C.yellow,'arrowYellow',null,700);
  lbl(svg,cx,cy-28,'next step →',C.yellow,11,800);
  svg.append('text').attr('x',cx).attr('y',cy+90).attr('text-anchor','middle')
    .attr('fill',C.blue).attr('font-size',10).attr('font-family','Courier New')
    .attr('cursor','pointer').style('opacity',0).text('→ index.html: Orchestration Patterns')
    .transition().delay(1000).duration(400).style('opacity',1);
  pkt(svg,cx-120,cy-10,cx+120,cy-10,C.yellow,750,1200);
}

// ── TRANSITION ────────────────────────────────────────────────────────────────

const scenes = [s0,s1,s2,s3,s4,s5,s6,s7,s8,s9,s10,s11,s12,s13,s14,s15];
