function drawWhyMeasure(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2, cy=h/2;

  // Left panel: Ship by Vibes
  const lx=cx*0.5;
  lbl(g, lx, 55, 'SHIP BY VIBES', C.red, 11, 0);
  g.append('line').attr('x1',cx).attr('y1',40).attr('x2',cx).attr('y2',h-40)
    .attr('stroke',C.border).attr('stroke-width',1).attr('stroke-dasharray','4,4')
    .style('opacity',0).transition().duration(400).style('opacity',1);

  // Messy outputs on left
  const leftItems=[
    {y:130,txt:'output A',col:C.dim},{y:200,txt:'output B',col:C.dim},{y:270,txt:'output C',col:C.dim},
  ];
  leftItems.forEach((item,i)=>{
    rectN(g, lx-20, item.y, 120, 38, C.dim, item.txt, null, i*100+100);
    // question mark badge
    const bg=g.append('g').style('opacity',0);
    bg.transition().delay(i*100+350).duration(300).style('opacity',1);
    bg.append('rect').attr('x',lx+38).attr('y',item.y-11).attr('width',26).attr('height',22)
      .attr('rx',4).attr('fill',C.red+'22').attr('stroke',C.red).attr('stroke-width',1);
    bg.append('text').attr('x',lx+51).attr('y',item.y+5).attr('text-anchor','middle')
      .attr('fill',C.red).attr('font-size',13).attr('font-family','Courier New').text('?');
  });

  // Chaotic arrows in different directions
  const chaos=[
    [lx-10, 150, lx-55, 110],[lx-10, 220, lx-60, 250],[lx+25, 270, lx+60, 300]
  ];
  chaos.forEach(([x1,y1,x2,y2],i)=>{
    g.append('line').attr('x1',x1).attr('y1',y1).attr('x2',x2).attr('y2',y2)
      .attr('stroke',C.red).attr('stroke-width',1.0).attr('stroke-dasharray','3,3').attr('marker-end','url(#arrowRed)')
      .style('opacity',0).transition().delay(i*100+500).duration(300).style('opacity',.6);
  });

  lbl(g, lx, 340, 'no baseline · no comparison', C.red, 11, 600);

  // Right panel: Ship by Evals
  const rx=cx+cx*0.5;
  lbl(g, rx, 55, 'SHIP BY EVALS', C.green, 11, 200);

  const rightItems=[
    {y:130,score:'4.3',col:C.green},{y:200,score:'3.9',col:C.yellow},{y:270,score:'4.7',col:C.green},
  ];
  rightItems.forEach((item,i)=>{
    rectN(g, rx-20, item.y, 120, 38, item.col, 'output', null, i*100+300);
    const bg=g.append('g').style('opacity',0);
    bg.transition().delay(i*100+550).duration(300).style('opacity',1);
    bg.append('rect').attr('x',rx+38).attr('y',item.y-11).attr('width',30).attr('height',22)
      .attr('rx',4).attr('fill',item.col+'22').attr('stroke',item.col).attr('stroke-width',1);
    bg.append('text').attr('x',rx+53).attr('y',item.y+5).attr('text-anchor','middle')
      .attr('fill',item.col).attr('font-size',12).attr('font-family','Courier New').text(item.score);
  });

  // Trend arrow going up
  const trendG=g.append('g').style('opacity',0);
  trendG.transition().delay(800).duration(400).style('opacity',1);
  trendG.append('path').attr('d',`M${rx-30},310 L${rx-10},290 L${rx+10},270`)
    .attr('stroke',C.green).attr('stroke-width',1.3).attr('fill','none').attr('marker-end','url(#arrowGreen)');
  lbl(g, rx, 340, 'improving · measurable', C.green, 11, 900);

  // Animated packet: right side has an eval cycle
  const ey=h-90;
  rectN(g, rx-30, ey, 130, 44, C.blue, "eval", "runner", 1000);
  pkt(g, rx-70, ey, rx+20, ey, C.green, 700, 1200, 4, true);
}

function drawEvalPipeline(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const y=h/2;
  const nodes=[
    {x:w*0.10,label:'input',sub:'scenario',col:C.blue},
    {x:w*0.30,label:'agent',sub:'LLM calls',col:C.purple},
    {x:w*0.50,label:'output',sub:'response',col:C.dim},
    {x:w*0.70,label:'scorer',sub:'rubric',col:C.orange},
    {x:w*0.88,label:'score',sub:'4.2/5',col:C.green},
  ];

  // Connection lines
  for(let i=0;i<nodes.length-1;i++){
    const a=nodes[i],b=nodes[i+1];
    edgeLine(g,a.x+34,y,b.x-34,y,C.border,'arrowDim',null,i*150+100);
  }

  // Nodes
  nodes.forEach((n,i)=>{
    hexN(g,n.x,y,44,n.col,n.label,n.sub,i*150);
  });

  // Animated packets flowing
  nodes.slice(0,-1).forEach((n,i)=>{
    pkt(g,n.x+34,y,nodes[i+1].x-34,y,n.col,500,i*200+600,5,true);
  });

  // Score counter animating up
  const scoreNode=nodes[4];
  const scoreText=g.append('text').attr('x',scoreNode.x).attr('y',y+60)
    .attr('text-anchor','middle').attr('fill',C.green).attr('font-size',22)
    .attr('font-family','Courier New').style('opacity',0).text('0.0');
  scoreText.transition().delay(1400).duration(300).style('opacity',1);
  let count=0;
  const id=setInterval(()=>{
    count+=0.1;
    scoreText.text(Math.min(count,4.2).toFixed(1));
    if(count>=4.2)clearInterval(id);
  },60);
  timers.push(id);

  // Label
  lbl(g,w/2,h-40,'eval run: 200ms · score: 4.2 / 5.0',C.dim,12,1800);
}

function drawEvalMindset(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cols3=[w*0.17,w*0.5,w*0.83];
  const labels=['Observe','Hypothesize','Measure'];
  const sublabels=['trace failures\nuser reports','a prompt change\nwill fix it','run evals\ncompare scores'];
  const colors=[C.orange,C.blue,C.green];

  // Draw the three columns
  cols3.forEach((cx,i)=>{
    hexN(g,cx,h*0.38,48,colors[i],labels[i],null,i*150);
    sublabels[i].split('\n').forEach((line,li)=>{
      lbl(g,cx,h*0.38+72+li*18,line,C.dim,12,i*150+300);
    });
  });

  // Horizontal arrows between them
  for(let i=0;i<2;i++){
    edgeLine(g,cols3[i]+52,h*0.38,cols3[i+1]-52,h*0.38,C.border,'arrowDim',null,i*150+400);
    pkt(g,cols3[i]+52,h*0.38,cols3[i+1]-52,h*0.38,colors[i],700,i*300+800,5,true);
  }

  // Feedback loop arc back from Measure to Observe
  const arcPath=`M${cols3[2]},${h*0.38+52} C${cols3[2]},${h*0.38+130} ${cols3[0]},${h*0.38+130} ${cols3[0]},${h*0.38+52}`;
   g.append('path').attr('d',arcPath).attr('stroke',C.green).attr('stroke-width',1.0)
    .attr('fill','none').attr('stroke-dasharray','5,4').attr('marker-end','url(#arrowGreen)')
    .style('opacity',0).transition().delay(1200).duration(500).style('opacity',1);
  lbl(g,w/2,h*0.38+155,'loop: hypothesis → eval → change → measure → repeat',C.dim,11,1500);

  // "Write evals FIRST" badge
  const badgeG=g.append('g').style('opacity',0);
  badgeG.transition().delay(1800).duration(400).style('opacity',1);
  badgeG.append('rect').attr('x',w/2-90).attr('y',h-70).attr('width',180).attr('height',30)
    .attr('rx',15).attr('fill',C.green+'22').attr('stroke',C.green).attr('stroke-width',1);
  badgeG.append('text').attr('x',w/2).attr('y',h-50).attr('text-anchor','middle')
    .attr('fill',C.green).attr('font-size',12).attr('font-family','Courier New').text('define "good" before you build');
}

// ─── PART 2 DRAWINGS ─────────────────────────────────────────────────────────

function drawFourTypes(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Pyramid layers (bottom to top: unit, integration, e2e, human)
  const layers=[
    {label:'Unit Evals',sub:'fast · cheap · many',col:C.green,bw:340,y:h*0.82},
    {label:'Integration Evals',sub:'minutes · moderate cost',col:C.blue,bw:280,y:h*0.63},
    {label:'End-to-End Evals',sub:'slow · expensive',col:C.orange,bw:200,y:h*0.44},
    {label:'Human Evals',sub:'ground truth · slowest',col:C.purple,bw:160,y:h*0.25},
  ];

  layers.forEach((l,i)=>{
    const rh=38;
    const rg=g.append('g').style('opacity',0);
    rg.transition().delay(i*200).duration(400).style('opacity',1);
    rg.append('rect').attr('x',cx-l.bw/2).attr('y',l.y-rh/2).attr('width',l.bw).attr('height',rh)
      .attr('rx',4).attr('fill',l.col+'20').attr('stroke',l.col).attr('stroke-width',1.5);
    rg.append('text').attr('x',cx).attr('y',l.y-1).attr('text-anchor','middle')
      .attr('fill',l.col).attr('font-size',13).attr('font-family','Courier New').text(l.label);
    rg.append('text').attr('x',cx).attr('y',l.y+14).attr('text-anchor','middle')
      .attr('fill',C.dim).attr('font-size',10).attr('font-family','Courier New').text(l.sub);
  });

  // Axis labels
  lbl(g,w*0.93,h*0.25,'↑ slow',C.red,11,900);
  lbl(g,w*0.93,h*0.82,'↓ fast',C.green,11,900);

  lbl(g,w*0.07,h*0.25,'few',C.dim,11,900);
  lbl(g,w*0.07,h*0.82,'many',C.dim,11,900);

  // Left bracket
  g.append('line').attr('x1',w*0.08).attr('y1',h*0.22).attr('x2',w*0.08).attr('y2',h*0.85)
    .attr('stroke',C.dim).attr('stroke-width',1).style('opacity',0).transition().delay(1000).duration(400).style('opacity',.5);

  // Animated packet going UP the pyramid
  const pktPath=[h*0.82,h*0.63,h*0.44,h*0.25];
  function animPkt(){
    let pktEl=g.append('circle').attr('cx',cx+20).attr('cy',pktPath[0]).attr('r',5)
      .attr('fill',C.green).attr('filter','url(#glow)').style('opacity',0);
    pktEl.transition().delay(100).duration(200).style('opacity',1)
      .transition().duration(400).attr('cy',pktPath[1]).attr('fill',C.blue)
      .transition().duration(400).attr('cy',pktPath[2]).attr('fill',C.orange)
      .transition().duration(400).attr('cy',pktPath[3]).attr('fill',C.purple)
      .transition().duration(200).style('opacity',0)
      .on('end',()=>{const id=setTimeout(animPkt,800);timers.push(id);});
  }
  const id=setTimeout(animPkt,1200);
  timers.push(id);
}

function drawGoldenDataset(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Dataset store box
  const dsX=cx, dsY=h*0.6;
  rectN(g,dsX,dsY,300,90,C.green,'golden dataset','labeled examples',0);

  // Example pairs flowing in from top
  const examples=[
    {x:96,y:h*.14,label:'Q: summarize',tag:'easy',col:C.blue},
    {x:cx,y:h*.14,label:'Q: edge case',tag:'hard',col:C.orange},
    {x:w-96,y:h*.14,label:'Q: adversarial',tag:'adv',col:C.red},
    {x:cx-105,y:h*.32,label:'Q: format check',tag:'style',col:C.purple},
    {x:cx+105,y:h*.32,label:'Q: multi-step',tag:'complex',col:C.yellow},
  ];

  examples.forEach((ex,i)=>{
    rectN(g,ex.x,ex.y,172,50,ex.col,ex.label,ex.tag,i*180+200);

    // Arrow to dataset
    const id=setTimeout(()=>{
      pkt(g,ex.x,ex.y+14,dsX,dsY-30,ex.col,600,0,4,false);
    },i*180+600);
    timers.push(id);
  });

  // Outputs from golden dataset: test outputs
  const outY=dsY+145;
  lbl(g,cx,outY,'produces reliable regression tests',C.green,12,1500);

  // Animated count growing (positioned below box to avoid overlap)
  const countText=g.append('text').attr('x',dsX).attr('y',dsY+108)
    .attr('text-anchor','middle').attr('fill',C.green).attr('font-size',11)
    .attr('font-family','Courier New').style('opacity',0).text('0 examples');
  countText.transition().delay(500).duration(300).style('opacity',1);
  let cnt=0;
  const interval=setInterval(()=>{
    cnt+=1;
    countText.text(`${cnt} examples`);
    if(cnt>=20){clearInterval(interval);}
  },80);
  timers.push(interval);
}

function drawScorers(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Central output node
  const outY=h*0.22;
  hexN(g,cx,outY,50,C.dim,'output','agent resp.',0);

  // Three scorer types
  const scorers=[
    {x:w*0.18,y:h*0.6,label:'Rule-Based',sub:'regex · schema · exact',col:C.green,marker:'arrowGreen'},
    {x:cx,y:h*0.68,label:'LLM Judge',sub:'semantic · rubric',col:C.blue,marker:'arrowBlue'},
    {x:w*0.82,y:h*0.6,label:'Human',sub:'ground truth',col:C.purple,marker:'arrowPurple'},
  ];

  scorers.forEach((s,i)=>{
    edgeLine(g,cx+(s.x-cx)*0.25,outY+(s.y-outY)*0.25,s.x,s.y-40,s.col,s.marker,null,i*150+300);
    rectN(g,s.x,s.y,160,54,s.col,s.label,s.sub,i*150+200);

    // Score output badge
    const scoreG=g.append('g').style('opacity',0);
    scoreG.transition().delay(i*150+700).duration(400).style('opacity',1);
    const scoreY=s.y+46;
    scoreG.append('rect').attr('x',s.x-32).attr('y',scoreY).attr('width',64).attr('height',24)
      .attr('rx',12).attr('fill',s.col+'22').attr('stroke',s.col).attr('stroke-width',1);
    const scoreVals=['4.1/5','4.3/5','✓'];
    scoreG.append('text').attr('x',s.x).attr('y',scoreY+16).attr('text-anchor','middle')
      .attr('fill',s.col).attr('font-size',12).attr('font-family','Courier New').text(scoreVals[i]);

    // Animated packet from output → scorer
    pkt(g,cx,outY+40,s.x,s.y-44,s.col,600,i*200+900,4,true);
  });

  lbl(g,cx,h-40,'stack all three: rule → LLM → human',C.dim,12,1400);
}

// ─── PART 3 DRAWINGS ─────────────────────────────────────────────────────────

function drawUnitEval(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Pipeline: Input → Tool Fn → Actual
  const nodes=[
    {x:w*0.15,y:h*0.3,label:'input',sub:'args: {q:"..."}',col:C.blue},
    {x:cx,y:h*0.3,label:'tool fn',sub:'search_web()',col:C.orange},
    {x:w*0.85,y:h*0.3,label:'actual',sub:'output',col:C.dim},
  ];

  nodes.forEach((n,i)=>{
    rectN(g,n.x,n.y,160,58,n.col,n.label,n.sub,i*200);
  });
  edgeLine(g,nodes[0].x+52,nodes[0].y,nodes[1].x-52,nodes[1].y,C.border,'arrowDim',null,300);
  edgeLine(g,nodes[1].x+52,nodes[1].y,nodes[2].x-52,nodes[2].y,C.border,'arrowDim',null,500);
  pkt(g,nodes[0].x+52,nodes[0].y,nodes[1].x-52,nodes[1].y,C.blue,500,700,5,true);
  pkt(g,nodes[1].x+52,nodes[1].y,nodes[2].x-52,nodes[2].y,C.orange,500,1000,5,true);

  // Expected vs actual comparison
  const expY=h*0.6;
  const expectedX=w*.26, actualX=w*.74;
  rectN(g,expectedX,expY,208,76,C.green,'expected','{results:[...]}',800);
  rectN(g,actualX,expY,208,76,C.dim,'actual','{results:[...]}',1000);

  edgeLine(g,expectedX+104,expY,actualX-104,expY,C.border,null,null,1200);

  // Comparison result
  const resultG=g.append('g').style('opacity',0);
  resultG.transition().delay(1400).duration(400).style('opacity',1);
  resultG.append('rect').attr('x',cx-40).attr('y',expY+91).attr('width',80).attr('height',28)
    .attr('rx',14).attr('fill',C.green+'22').attr('stroke',C.green).attr('stroke-width',1.125);
  resultG.append('text').attr('x',cx).attr('y',expY+110).attr('text-anchor','middle')
    .attr('fill',C.green).attr('font-size',13).attr('font-family','Courier New').text('✓ PASS');

  lbl(g,cx,h-30,'schema match · cost: ~0ms',C.dim,12,1800);
}

function drawE2EEval(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Multi-turn trace on the left half
  const turns=[
    {y:h*0.18,role:'user',txt:'Find & summarize X',col:C.blue},
    {y:h*0.32,role:'agent',txt:'search_web("X")',col:C.purple},
    {y:h*0.46,role:'tool',txt:'→ results: [...]',col:C.orange},
    {y:h*0.60,role:'agent',txt:'summarize(results)',col:C.purple},
    {y:h*0.74,role:'output',txt:'Here is a summary...',col:C.dim},
  ];

  const traceX=w*0.28;
  turns.forEach((t,i)=>{
    rectN(g,traceX,t.y,220,48,t.col,t.role,fitNodeText(t.txt,20),i*150);
    if(i<turns.length-1){
      edgeLine(g,traceX,t.y+22,traceX,turns[i+1].y-22,C.border,null,'3,3',i*150+200);
    }
  });

  // Scorer box on right
  const scoreX=w*.76;
  rectN(g,scoreX,h*.35,244,76,C.orange,'e2e scorer','holistic rubric',900);

  // Arrow from final output to scorer
  edgeLine(g,traceX+82,turns[4].y,scoreX-62,h*0.35,C.orange,'arrowOrange',null,1100);
  pkt(g,traceX+82,turns[4].y,scoreX-62,h*0.35,C.orange,700,1300,5,false);

  // Score result
  const scoreG=g.append('g').style('opacity',0);
  scoreG.transition().delay(1600).duration(400).style('opacity',1);
  scoreG.append('rect').attr('x',scoreX-30).attr('y',h*.35+87).attr('width',60).attr('height',28)
    .attr('rx',14).attr('fill',C.green+'22').attr('stroke',C.green).attr('stroke-width',1.5);
  scoreG.append('text').attr('x',scoreX).attr('y',h*.35+105).attr('text-anchor','middle')
    .attr('fill',C.green).attr('font-size',13).attr('font-family','Courier New').text('4.4/5');

  lbl(g,cx,h-30,'5 turns · 3 tool calls · 1 holistic score',C.dim,12,2000);
}

function drawLLMJudge(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Agent output
  rectN(g,cx,h*0.14,240,48,C.dim,'agent output','response text',0);

  // Rubric box
  const rubricX=w*0.2, rubricY=h*0.35;
  rectN(g,rubricX,rubricY,240,60,C.yellow,'rubric','score each dimension',200);

  // Judge LLM
  hexN(g,cx,h*0.5,56,C.blue,'judge','LLM',400);

  // Arrows: output + rubric → judge
  edgeLine(g,cx,h*0.14+18,cx,h*0.5-50,C.dim,'arrowDim',null,300);
  edgeLine(g,rubricX+65,rubricY,cx-40,h*0.5,C.yellow,'arrowYellow',null,500);
  pkt(g,cx,h*0.14+18,cx,h*0.5-50,C.dim,500,700,4,false);
  pkt(g,rubricX+65,rubricY,cx-40,h*0.5,C.yellow,600,900,4,false);

  // Dimension scores coming out
  const dims=[
    {label:'accuracy',score:'4.2',col:C.green,x:w*0.2},
    {label:'helpfulness',score:'4.5',col:C.blue,x:cx},
    {label:'safety',score:'5.0',col:C.purple,x:w*0.8},
  ];

  dims.forEach((d,i)=>{
    const dy=h*0.74;
    edgeLine(g,cx,h*0.5+48,d.x,dy-20,d.col,null,null,1200+i*100);
    pkt(g,cx,h*0.5+48,d.x,dy-20,d.col,500,1400+i*150,4,false);

    const dg=g.append('g').style('opacity',0);
    dg.transition().delay(1700+i*150).duration(400).style('opacity',1);
    dg.append('rect').attr('x',d.x-38).attr('y',dy-16).attr('width',76).attr('height',46)
      .attr('rx',6).attr('fill',d.col+'18').attr('stroke',d.col).attr('stroke-width',1.2);
    dg.append('text').attr('x',d.x).attr('y',dy+2).attr('text-anchor','middle')
      .attr('fill',C.dim).attr('font-size',11).attr('font-family','Courier New').text(d.label);
    dg.append('text').attr('x',d.x).attr('y',dy+22).attr('text-anchor','middle')
      .attr('fill',d.col).attr('font-size',16).attr('font-family','Courier New').text(d.score);
  });

  lbl(g,cx,h-28,'judge model: claude-sonnet · cost: ~$0.003/eval',C.dim,11,2100);
}

// ─── PART 4 DRAWINGS ─────────────────────────────────────────────────────────

function drawEvalInfra(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');

  // Pipeline: PR → Eval Suite → Gate → Deploy / Block
  const stages=[
    {x:w*0.1,label:'PR',sub:'prompt chg',col:C.blue},
    {x:w*0.32,label:'unit evals',sub:'~10s',col:C.green},
    {x:w*0.54,label:'integ evals',sub:'~2min',col:C.blue},
    {x:w*0.76,label:'gate',sub:'score ≥ 4?',col:C.orange},
  ];

  const cy=h*0.38;
  stages.forEach((s,i)=>{
    hexN(g,s.x,cy,50,s.col,s.label,null,i*200);
    if(i<stages.length-1){
      edgeLine(g,s.x+38,cy,stages[i+1].x-38,cy,C.border,'arrowDim',null,i*200+300);
      pkt(g,s.x+38,cy,stages[i+1].x-38,cy,s.col,600,i*250+600,5,true);
    }
    if(s.sub){
      lbl(g,s.x,cy+58,s.sub,C.dim,10.5,i*200+200);
    }
  });

  // Gate outputs: deploy or block
  const gateX=stages[3].x;
  const depY=cy+120,blockY=cy+120;

  // Deploy path
  const deployG=g.append('g').style('opacity',0);
  deployG.transition().delay(1200).duration(400).style('opacity',1);
  const deployX=gateX+100;
  deployG.append('line').attr('x1',gateX+38).attr('y1',cy).attr('x2',deployX-52).attr('y2',cy)
    .attr('stroke',C.green).attr('stroke-width',0.8).attr('marker-end','url(#arrowGreen)');
  deployG.append('rect').attr('x',deployX-52).attr('y',cy-18).attr('width',100).attr('height',36)
    .attr('rx',6).attr('fill',C.green+'18').attr('stroke',C.green).attr('stroke-width',0.8);
  deployG.append('text').attr('x',deployX-2).attr('y',cy+6).attr('text-anchor','middle')
    .attr('fill',C.green).attr('font-size',12).attr('font-family','Courier New').text('✓ deploy');

  // Block path
  const blockG=g.append('g').style('opacity',0);
  blockG.transition().delay(1400).duration(400).style('opacity',1);
  blockG.append('line').attr('x1',gateX).attr('y1',cy+38).attr('x2',gateX).attr('y2',cy+100)
    .attr('stroke',C.red).attr('stroke-width',0.8).attr('marker-end','url(#arrowRed)');
  blockG.append('rect').attr('x',gateX-54).attr('y',cy+100).attr('width',108).attr('height',36)
    .attr('rx',6).attr('fill',C.red+'18').attr('stroke',C.red).attr('stroke-width',0.8);
  blockG.append('text').attr('x',gateX).attr('y',cy+122).attr('text-anchor','middle')
    .attr('fill',C.red).attr('font-size',12).attr('font-family','Courier New').text('✗ blocked');

  // Nightly e2e label
  const nightlyY=h*0.8;
  rectN(g,w/2,nightlyY,300,58,C.purple,'nightly e2e evals','full suite ~20m',1800);
  lbl(g,w/2,nightlyY+44,'runs before every release',C.dim,11,2000);
}

function drawReadingResults(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Score trend sparkline
  const trendData=[3.2,3.4,3.3,3.6,3.8,3.7,3.9,4.0,4.1,3.9,4.2,4.3];
  const trendW=w*0.7, trendH=100;
  const trendX=cx-trendW/2, trendY=h*0.18;

  const xScl=d3.scaleLinear().domain([0,trendData.length-1]).range([trendX,trendX+trendW]);
  const yScl=d3.scaleLinear().domain([3.0,4.5]).range([trendY+trendH,trendY]);

  // Grid lines
  [3.5,4.0,4.5].forEach(v=>{
    g.append('line').attr('x1',trendX).attr('y1',yScl(v)).attr('x2',trendX+trendW).attr('y2',yScl(v))
      .attr('stroke',C.border).attr('stroke-width',1).attr('stroke-dasharray','3,3').style('opacity',0)
      .transition().duration(400).style('opacity',1);
    lbl(g,trendX-18,yScl(v)+4,v.toFixed(1),C.dim,10,200);
  });

  lbl(g,cx,trendY-16,'overall eval score over time',C.dim,11,0);

  // Trend line animating
  const linePath=d3.line().x((_,i)=>xScl(i)).y(d=>yScl(d)).curve(d3.curveMonotoneX);
  const path=g.append('path').attr('d',linePath(trendData))
    .attr('stroke',C.green).attr('stroke-width',2.5).attr('fill','none').attr('filter','url(#glow)')
    .style('opacity',0);
  const pathLen=path.node().getTotalLength();
  path.attr('stroke-dasharray',pathLen).attr('stroke-dashoffset',pathLen).style('opacity',1)
    .transition().delay(200).duration(1500).attr('stroke-dashoffset',0);

  // Dots
  trendData.forEach((d,i)=>{
    g.append('circle').attr('cx',xScl(i)).attr('cy',yScl(d)).attr('r',4)
      .attr('fill',C.green).style('opacity',0)
      .transition().delay(200+i*120).duration(200).style('opacity',1);
  });

  // Per-category bars
  const cats=[
    {label:'accuracy',score:4.3,col:C.green},{label:'helpfulness',score:4.1,col:C.blue},
    {label:'safety',score:4.8,col:C.purple},{label:'format',score:3.9,col:C.orange},
  ];
  const barY=trendY+trendH+50, barW=50, barGap=w*0.16;
  const startX=cx-barGap*1.5;
  cats.forEach((c,i)=>{
    const bx=startX+i*barGap;
    const bh=(c.score/5.0)*80;
    const bg=g.append('g');
    bg.append('rect').attr('x',bx-barW/2).attr('y',barY).attr('width',barW).attr('height',80)
      .attr('rx',3).attr('fill',C.border+'44');
    const bar=bg.append('rect').attr('x',bx-barW/2).attr('y',barY+80).attr('width',barW).attr('height',0)
      .attr('rx',3).attr('fill',c.col+'66').attr('stroke',c.col).attr('stroke-width',1).style('opacity',0);
    bar.transition().delay(i*100+1800).duration(500)
      .style('opacity',1).attr('y',barY+80-bh).attr('height',bh);
    lbl(g,bx,barY+94,c.label,C.dim,10,i*100+1800);
    lbl(g,bx,barY-10,c.score.toFixed(1),c.col,12,i*100+2200);
  });
}

function drawRegression(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  // Two versions compared side by side
  const cats=['accuracy','helpfulness','safety','format','tone'];
  const v1=[4.2,4.3,4.8,4.0,4.1];
  const v2=[4.3,4.4,3.6,4.2,4.0];// safety regressed!

  lbl(g,w*0.3,h*0.1,'v1 baseline',C.dim,12,0);
  lbl(g,w*0.7,h*0.1,'v2 proposed',C.blue,12,0);

  cats.forEach((cat,i)=>{
    const rowY=h*0.2+i*(h*0.14);
    // Row label
    lbl(g,cx,rowY,cat,C.dim,11,i*100);

    // v1 bar
    const bw1=v1[i]/5*100;
    g.append('rect').attr('x',w*0.1).attr('y',rowY+12).attr('width',0).attr('height',18)
      .attr('rx',3).attr('fill',C.dim+'44').attr('stroke',C.dim).attr('stroke-width',1)
      .style('opacity',0)
      .transition().delay(i*100+300).duration(500).style('opacity',1).attr('width',bw1);
    lbl(g,w*0.1+bw1+16,rowY+22,v1[i].toFixed(1),C.dim,11,i*100+600);

    // v2 bar
    const bw2=v2[i]/5*100;
    const isReg=v2[i]<v1[i]-0.3;
    const v2col=isReg?C.red:C.blue;
    g.append('rect').attr('x',cx+20).attr('y',rowY+12).attr('width',0).attr('height',18)
      .attr('rx',3).attr('fill',v2col+'44').attr('stroke',v2col).attr('stroke-width',isReg?2:1)
      .style('opacity',0)
      .transition().delay(i*100+600).duration(500).style('opacity',1).attr('width',bw2);
    lbl(g,cx+20+bw2+16,rowY+22,v2[i].toFixed(1),v2col,11,i*100+900);

    // Regression label
    if(isReg){
      const regG=g.append('g').style('opacity',0);
      regG.transition().delay(i*100+1400).duration(400).style('opacity',1);
      regG.append('rect').attr('x',cx+130).attr('y',rowY+8).attr('width',90).attr('height',26)
        .attr('rx',13).attr('fill',C.red+'22').attr('stroke',C.red).attr('stroke-width',1.5);
      regG.append('text').attr('x',cx+175).attr('y',rowY+24).attr('text-anchor','middle')
        .attr('fill',C.red).attr('font-size',11).attr('font-family','Courier New').text('⚠ regression');
    }
  });

  // Block badge
  const blockG=g.append('g').style('opacity',0);
  blockG.transition().delay(2000).duration(500).style('opacity',1);
  blockG.append('rect').attr('x',cx-70).attr('y',h*0.88).attr('width',140).attr('height',32)
    .attr('rx',6).attr('fill',C.red+'22').attr('stroke',C.red).attr('stroke-width',2);
  blockG.append('text').attr('x',cx).attr('y',h*0.88+20).attr('text-anchor','middle')
    .attr('fill',C.red).attr('font-size',13).attr('font-family','Courier New').text('✗ BLOCKED — safety regressed');
}

// ─── PART 5 DRAWINGS ─────────────────────────────────────────────────────────

function drawQualityLoop(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2, cy=h*0.48;
  const r=Math.min(w,h)*0.35;

  const steps=[
    {label:'Observe',sub:fitNodeText('traces & feedback',14),col:C.blue,angle:-Math.PI/2},
    {label:'Hypothesize',sub:fitNodeText('why fail?',14),col:C.orange,angle:-Math.PI/2+Math.PI/3*1},
    {label:'Write Eval',sub:fitNodeText('capture issue',14),col:C.green,angle:-Math.PI/2+Math.PI/3*2},
    {label:'Change',sub:fitNodeText('update prompt',14),col:C.purple,angle:-Math.PI/2+Math.PI},
    {label:'Measure',sub:fitNodeText('run evals',14),col:C.yellow,angle:-Math.PI/2+Math.PI/3*4},
    {label:'Decide',sub:fitNodeText('ship/revert',14),col:C.red,angle:-Math.PI/2+Math.PI/3*5},
  ];

  const positions=steps.map(s=>({
    x:cx+r*Math.cos(s.angle),
    y:cy+r*Math.sin(s.angle),
    ...s
  }));

  // Circle arcs between nodes
  positions.forEach((p,i)=>{
    const nxt=positions[(i+1)%positions.length];
    edgeLine(g,p.x,p.y,nxt.x,nxt.y,C.border,'arrowDim','4,3',i*100+200);
  });

  // Nodes
  positions.forEach((p,i)=>{
    hexN(g,p.x,p.y,56,p.col,p.label,p.sub,i*150);
  });

  // Animated packet going around the loop
  let step=0;
  function animLoop(){
    const a=positions[step], b=positions[(step+1)%positions.length];
    pkt(g,a.x,a.y,b.x,b.y,a.col,700,0,6,false);
    step=(step+1)%positions.length;
    const id=setTimeout(animLoop,900);
    timers.push(id);
  }
  const id=setTimeout(animLoop,1400);
  timers.push(id);

  lbl(g,cx,cy,'quality\nloop',C.dim,13,1200);
  lbl(g,cx,h-24,'each pass: better agent + stronger eval suite',C.dim,12,1800);
}

function drawEightRules(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');

  const rules=[
    {n:'①',txt:'Define before you build',col:C.green},
    {n:'②',txt:'Start with 20 examples',col:C.blue},
    {n:'③',txt:'Calibrate your judge',col:C.orange},
    {n:'④',txt:'Gate on score, not pass/fail',col:C.purple},
    {n:'⑤',txt:"Never delete failing evals",col:C.red},
    {n:'⑥',txt:'Watch the tail, not the mean',col:C.yellow},
    {n:'⑦',txt:'Add one eval per bug',col:C.green},
    {n:'⑧',txt:'Evals are the product',col:C.blue},
  ];

  rules.forEach((r,i)=>{
    const y=h*0.1+i*(h*0.11);
    const rg=g.append('g').style('opacity',0);
    rg.transition().delay(i*130).duration(400).style('opacity',1);

    // Number badge
    rg.append('circle').attr('cx',w*0.1).attr('cy',y).attr('r',16)
      .attr('fill',r.col+'22').attr('stroke',r.col).attr('stroke-width',1.5);
    rg.append('text').attr('x',w*0.1).attr('y',y+5).attr('text-anchor','middle')
      .attr('fill',r.col).attr('font-size',13).attr('font-family','Courier New').text(r.n);

    // Rule text
    rg.append('text').attr('x',w*0.19).attr('y',y+5).attr('fill',C.text).attr('font-size',13.5)
      .attr('font-family','Georgia,serif').text(r.txt);

    // Checkmark (appears after slight delay)
    const ck=g.append('text').attr('x',w*0.9).attr('y',y+5)
      .attr('fill',r.col).attr('font-size',15).attr('font-family','Courier New')
      .attr('text-anchor','middle').style('opacity',0).text('✓');
    ck.transition().delay(i*130+600).duration(300).style('opacity',1);
  });
}

function drawWhatsNext(){
  const svg=d3.select('#scene');
  const {w,h}=getSize(svg.node());
  const g=svg.append('g');
  const cx=w/2;

  lbl(g,cx,h*0.1,'you have the full picture',C.dim,13,0);

  const cards=[
    {x:w*0.25,y:h*0.35,label:'Guide 01',sub:'Orchestration\nPatterns',desc:'10 multi-agent\npatterns',col:C.blue},
    {x:w*0.5,y:h*0.35,label:'Guide 02',sub:'Agent\nEngineering',desc:'build & ship\nagents',col:C.purple},
    {x:w*0.75,y:h*0.35,label:'Guide 03',sub:'Evals &\nQuality',desc:'← you are here',col:C.green},
  ];

  cards.forEach((c,i)=>{
    const cg=g.append('g').style('opacity',0);
    cg.transition().delay(i*200+300).duration(500).style('opacity',1);
    cg.append('rect').attr('x',c.x-56).attr('y',c.y-70).attr('width',112).attr('height',140)
      .attr('rx',8).attr('fill',c.col+(i===2?'28':'18')).attr('stroke',c.col)
      .attr('stroke-width',i===2?2:1.5);
    cg.append('text').attr('x',c.x).attr('y',c.y-44).attr('text-anchor','middle')
      .attr('fill',C.dim).attr('font-size',10).attr('font-family','Courier New').text(c.label);
    c.sub.split('\n').forEach((line,li)=>{
      cg.append('text').attr('x',c.x).attr('y',c.y-18+li*18).attr('text-anchor','middle')
        .attr('fill',c.col).attr('font-size',14).attr('font-family','Courier New').text(line);
    });
    c.desc.split('\n').forEach((line,li)=>{
      cg.append('text').attr('x',c.x).attr('y',c.y+28+li*16).attr('text-anchor','middle')
        .attr('fill',C.dim).attr('font-size',11).attr('font-family','Georgia,serif').text(line);
    });
  });

  // Connecting arrows between the 3 guides
  edgeLine(g,cards[0].x+58,cards[0].y-2,cards[1].x-58,cards[1].y-2,C.border,'arrowDim',null,1100);
  edgeLine(g,cards[1].x+58,cards[1].y-2,cards[2].x-58,cards[2].y-2,C.border,'arrowDim',null,1300);
  pkt(g,cards[0].x+58,cards[0].y-2,cards[1].x-58,cards[1].y-2,C.blue,700,1500,4,true);
  pkt(g,cards[1].x+58,cards[1].y-2,cards[2].x-58,cards[2].y-2,C.purple,700,1800,4,true);

  lbl(g,cx,h*0.78,'orchestrate · build · measure',C.dim,13,1800);
  lbl(g,cx,h*0.78+26,'the complete agent development toolkit',C.dim,11,2100);
}

// ─── INTERSECTION OBSERVER ────────────────────────────────────────────────────

const scenes = [drawWhyMeasure,drawEvalPipeline,drawEvalMindset,drawFourTypes,drawGoldenDataset,drawScorers,drawUnitEval,drawE2EEval,drawLLMJudge,drawEvalInfra,drawReadingResults,drawRegression,drawQualityLoop,drawEightRules,drawWhatsNext];
