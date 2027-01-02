(()=>{
'use strict';
const h=React.createElement,by=id=>document.getElementById(id),names=Object.fromEntries(lessons.map(l=>[l.id,l]));
const icons={
 bot:'M12 3v3 M11 2h2 M4 9Q4 6 7 6H17Q20 6 20 9V17Q20 20 17 20H7Q4 20 4 17Z M9 11v2m6-2v2M10 16h4M2 11v4M22 11v4',
 eye:'M2 12Q12 -3 22 12Q12 27 2 12Z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 idea:'M9 17C9 14 5 14 5 9a7 7 0 1 1 14 0c0 5-4 5-4 8Z M10 21h4 M12 17v-6M10 9l2 2 2-2',
 bolt:'M14 2L4 14h7l-1 8 10-13h-7Z',
 tag:'M3 3h9l10 10-9 9L3 12Z M9 8a1.3 1.3 0 1 1-2.6 0 1.3 1.3 0 1 1 2.6 0',
 truck:'M2 17V5h12v12H8m-4 0H2 M14 9h5l3 5v3h-2m-4 0h-2M8 18a2 2 0 1 1-4 0 2 2 0 0 1 4 0m12 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0',
 star:'M12 2l3 6.4 7 1-5 5 1 7-6-3.3-6 3.3 1-7-5-5 7-1Z',
 doc:'M5 2h10l4 4v16H5Z M14 2v6h5 M9 12h6m-6 4h5',
 check:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M8 12l3 3 5-6',
 stack:'M2 7l10-5 10 5-10 5Z M2 12l10 5 10-5M2 17l10 5 10-5',
 split:'M12 21V10M4 4v4q0 6 8 6t8-6V4 M1 7l3-3 3 3M9 7l3-3 3 3M17 7l3-3 3 3',
 merge:'M12 3v17M4 4v5q0 5 8 5t8-5V4M8 17l4 4 4-4',
 group:'M13 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0M2 20q0-7 7.5-7T17 20M17 4q6 3 0 6m1 4q4 1 4 6',
 edit:'M16 4l4 4M3 21l1-6L17 2l5 5L9 20Z M13 21h8',
 chat:'M4 4h16v13H10l-6 4V4ZM8 9h8m-8 4h5',
 person:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21q0-8 8-8t8 8'
};
function icon(key){
 return h('svg',{viewBox:'0 0 24 24',width:27,height:27,fill:'none',stroke:'currentColor',strokeWidth:1.8,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},h('path',{d:icons[key]}))
}
document.querySelector('.skip').onclick=e=>{e.preventDefault();by('lesson').focus()};
// Orchestration has a ten-pattern tour inside its 22-lesson sequence.
const tour=patterns.filter(p=>!p.exercise);
const phaseGuide=['advanced','capstone'].includes(guide.slug);
const phaseStart=(item,i)=>phaseGuide && item.chapter!==lessons[i-1]?.chapter;
const keyOf=l=>patterns.find(p=>p.id===l.id)?.slug||'lesson-'+l.id;
function identify(){
 const key=location.hash.slice(1);
 if(!key && guide.slug==='orchestration'){
  const step=new URLSearchParams(location.search).get('step');
  if(step && /^\d+$/.test(step.trim()) && names[Number(step)])return names[Number(step)];
 }
 const oldStep=key.match(/^(?:step-?|lesson-)(\d+)$/);
 if(oldStep&&names[Number(oldStep[1])])return names[Number(oldStep[1])];
 return lessons.find(l=>keyOf(l)===key)||lessons[0];
}
function connect(p,edge,focus,i,reverse){
 const [start,end,mode]=edge,[,x,y]=p.nodes[start],[,u,v]=p.nodes[end];
 const horizontal=y===v,dir=u>x?1:-1;
 let path;
 if(mode==='curve') path='M'+x+' '+(y+54)+' C'+x+' 244 '+u+' 244 '+u+' '+(v+55);
 else if(horizontal)path='M'+(x+dir*32)+' '+y+' L'+(u-dir*33)+' '+v;
 else if(p.slug==='react-loop'&&end===0)path='M'+x+' '+(y-30)+' Q65 43 147 43';
 else if(p.slug==='react-loop'&&start===0)path='M213 43 Q294 43 294 147';
 else{
  const y1=y+(p.nodes.length>4?43:52),y2=v-(p.nodes.length>4?21:28),mid=(y1+y2)/2;
  const from='M'+x+' '+y1+' C'+x+' '+mid+' '+u+' '+mid+' '+u+' '+y2;
  path=reverse?'M'+u+' '+y2+' C'+u+' '+mid+' '+x+' '+mid+' '+x+' '+y1:from;
 }
 const active=focus.includes(reverse?start:end);
 const style=active?'em':'reg';
 return h('path',{key:i,d:path,fill:'none',stroke:active?'var(--action)':'var(--trail)',strokeWidth:2.1,markerEnd:'url(#'+style+')',markerStart:mode==='both'?'url(#'+style+')':undefined,className:active?'moving':''});
}
function Graphic({pattern:p,step,halt}){
 const focus=halt?[]:p.steps[step][2],reverse=guide.slug==='orchestration'&&p.id===5&&step>=2;
 return h('div',{className:'map'+(p.nodes.length>4?' compact':'')+(guide.slug!=='orchestration'?' flow':''),role:'img','aria-label':p.name+'. '+p.nodes.map(n=>n[0]).join(', ')+'. '+(halt?'Stopped':p.steps[step][0])},
 h('svg',{className:'links',viewBox:'0 0 360 258',preserveAspectRatio:'none','aria-hidden':true},
 h('defs',null,...['reg','em'].map((m,i)=>h('marker',{key:m,id:m,viewBox:'0 0 10 10',refX:9,refY:5,markerWidth:5,markerHeight:5,orient:'auto-start-reverse'},h('path',{d:'M0 0L10 5L0 10Z',fill:i?'var(--action)':'var(--trail)'})))),
 ...p.edges.map((edge,i)=>connect(p,edge,focus,i,reverse))),
 ...p.nodes.map(([title,x,y,type],i)=>h('div',{className:'node'+(focus.includes(i)?' active':''),key:i,style:{left:x/3.6+'%',top:y/2.58+'%'}},h('div',{className:'orb'},icon(type)),h('span',null,title))));
}
function Example({p}){
 const [n,set]=React.useState(0),[halted,halt]=React.useState(false);
 const end=n===p.steps.length-1,review=guide.slug==='orchestration'&&p.id===13&&n===1&&!halted;
 const [title,text]=halted?['Order stopped','The buyer declined the proposed purchase. No order was submitted. A revised order needs another review.']:p.steps[n];
 function reset(){set(0);halt(false)}
 return h('section',{className:'demo','aria-label':'Step-by-step example'},
 h('div',{className:'cap'},h('strong',null,'Example'),h('span',null,halted?'Stopped':'Step '+(n+1)+' of '+p.steps.length)),
 h(Graphic,{pattern:p,step:n,halt:halted}),
 h('div',{className:'result','aria-live':'polite','aria-atomic':true},h('h3',null,title),h('p',null,text)),
 h('div',{className:'row'},
 review?h('button',{className:'plain',onClick:()=>halt(true)},'Decline'):h('button',{className:'plain',disabled:n===0,onClick:()=>{if(halted)halt(false);else set(n-1)}},'Back'),
 h('div',{className:'dots','aria-hidden':true},...p.steps.map((_,i)=>h('i',{key:i,className:i===n?'on':''}))),
 h('button',{className:'cta',onClick:()=>end||halted?reset():set(n+1)},review?'Approve':end||halted?'Replay':'Next step')));
}
function detail(t,body){return h('details',null,h('summary',null,t),body)}
function source(l){return h('div',{className:'original'},h('h3',null,l.title),h('div',{dangerouslySetInnerHTML:{__html:l.body}}))}
const numbering=n=>String(n).padStart(2,'0');
function OriginalVisual({lesson:l}){
 const image=typeof previews==='undefined'?null:previews[l.id];
 return h('figure',{className:'demo original-visual'},
 h('div',{className:'cap'},h('strong',null,guide.sectionVisual?'Section illustration':'Concept illustration')),
 image?h('button',{className:'preview-button',onClick:()=>inspect(l),'aria-label':'Enlarge illustration'},h('img',{src:'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(image),alt:l.title,loading:'eager'}),h('span',{className:'preview-zoom'},'Enlarge illustration')):null,
 h('figcaption',null,guide.sectionVisual?'This illustration is shared by the lessons in this section.':'Explore the original diagram with playback and zoom.'),
 h('button',{className:'cta',onClick:()=>play(l)},'Play original animation'));
}
function splitBody(l){
 const t=document.createElement('template');t.innerHTML=l.body;
 const first=t.content.firstElementChild;
 if(first?.tagName!=='P')return {lead:'',rest:l.body};
 const lead=first.outerHTML;first.remove();return {lead,rest:t.innerHTML};
}
// Only links opened from the examples list use its filtered reading order.
// Normal lesson links and the ten-pattern tour retain their original sequences.
function navigation(l) {
 const params=new URLSearchParams(location.search);
 const filters=Directory.filters();
 const results=params.get('from')==='examples'?Directory.match(filters):[];
 const current=results.findIndex(item=>item.guide===guide.slug && item.slug===keyOf(l));
 const example=current>=0;
 const patternIndex=tour.findIndex(item=>item.id===l.id);
 const pattern=!example && patternIndex>=0 && guide.slug==='orchestration';
 const items=example?results:pattern?tour:lessons;
 const pos=example?current:pattern?patternIndex:lessons.indexOf(l);
 const unit=example?'example':pattern?'pattern':'lesson';
 const href=item=>example?'../'+Directory.link(item,filters):'#'+keyOf(item);
 const directoryLink='../'+Directory.home(filters,keyOf(l));
 function neighbor(delta){
  const item=items[pos+delta];
  if(item)return {href:href(item),label:(delta<0?'Previous ':'Next ')+unit,title:item.name||item.title};
  if(example)return null;
  if(pattern)return delta>0?{href:href(items[0]),label:'First pattern',title:items[0].name}:null;
  const adjacent=GUIDE_INDEX[guide.number-1+delta];
  if(!adjacent)return delta>0?{href:'../#guides',label:'All guides'}:null;
  return {label:delta<0?'Previous guide':'Next guide',title:adjacent.title,
   href:'../'+adjacent.slug+'/'+(delta<0?'#'+adjacent.last:'')};
 }
 return {items,pos,unit,example,pattern,href,directoryLink,prev:neighbor(-1),next:neighbor(1)};
}

function Pager({nav}){
 function action(item,back){
  if(!item)return null;
  const label=item.label+(item.title?' · '+item.title:'');
  const icon=h('svg',{width:18,height:18,viewBox:'0 0 20 20',fill:'none',stroke:'currentColor',
    strokeWidth:2,strokeLinecap:'round',strokeLinejoin:'round','aria-hidden':true},
    h('path',{d:back?'M12 4l-6 6 6 6':'M8 4l6 6-6 6'}));
  return h('a',{className:back?'previous':'next',href:item.href,'aria-label':label,title:label},
   back?icon:null,h('span',null,item.label),back?null:icon);
 }
 return h('nav',{className:'sub','aria-label':'Navigate by '+nav.unit},h('div',{className:'line'},
  nav.example?h('a',{className:'back-results',href:nav.directoryLink},'← Back to examples'):
   h('button',{className:'select','aria-haspopup':'dialog',onClick:()=>openContents(nav.pattern)},guide.title,
    h('svg',{width:16,height:16,viewBox:'0 0 16 16',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},h('path',{d:'M3 6L8 11L13 6'}))),
  h('span',{className:'num','aria-label':nav.unit+' '+(nav.pos+1)+' of '+nav.items.length},(nav.pos+1)+' / '+nav.items.length),
  action(nav.prev,true),action(nav.next,false),
  h('span',{className:'position',style:{width:((nav.pos+1)*100/nav.items.length)+'%'},'aria-hidden':true})));
}

function Rail({nav,progress}){
 const active=React.useRef(null);
 React.useLayoutEffect(()=>{
  const row=active.current;
  if(row){
   const parent=row.parentElement;
   parent.scrollTop=Math.max(0,row.offsetTop-(parent.clientHeight-row.clientHeight)/2);
  }
 },[nav.pos]);
 return h('nav',{className:'rail','aria-label':nav.example?'Matching examples':guide.title+(nav.pattern?' patterns':' lessons')},
  h('div',{className:'eyebrow'},nav.example?'Interactive examples':guide.title),
  nav.items.map((q,i)=>h(React.Fragment,{key:nav.href(q)},
   !nav.example && phaseStart(q,i)?h('strong',{className:'phase'},q.chapter):null,
   nav.example && nav.items[i-1]?.guide!==q.guide?h('strong',{className:'phase'},q.title):null,
   h('a',{href:nav.href(q),ref:i===nav.pos?active:null,'aria-current':i===nav.pos?'page':undefined},
    h('span',null,numbering(i+1)),q.name||q.title,
    progress.done.has(nav.example?Learning.id(q.guide,q.slug):Learning.id(guide.slug,keyOf(q)))?
     h('span',{className:'done-mark','aria-label':'Completed',role:'img'},'✓'):null))));
}
function ExampleLinks({nav}){
 return h('nav',{className:'lesson-navigation','aria-label':'Example sequence'},
  nav.prev?h('a',{href:nav.prev.href},'← Previous example'):null,
  nav.next?h('a',{href:nav.next.href},'Next example →'):h('a',{href:nav.directoryLink},'Back to examples'));
}
function Completion({lesson,progress}){
 const key=Learning.id(guide.slug,keyOf(lesson));
 const complete=progress.done.has(key);
 const count=progress.count(guideInfo);
 if(progress.blocked)return h('p',{className:'storage-note',role:'status'},'Progress can’t be saved in this browser.');
 return h('div',{className:'completion'},
  h('button',{type:'button',className:'mark-complete','aria-pressed':complete,
    title:complete?'Mark this lesson incomplete':'Mark this lesson complete',
    onClick:()=>progress.toggle(key)},
   h('span',{'aria-hidden':true},complete?'✓':''),complete?'Completed':'Mark complete'),
  h('span',{role:'status'},count===guideInfo.count?'Guide complete':count+' of '+guideInfo.count+' complete'));
}
const guideInfo=GUIDE_INDEX.find(g=>g.slug===guide.slug);
function Reader({lesson:l}){
 const progress=Learning.useProgress();
 const p=patterns.find(p=>p.id===l.id),a=lessons.indexOf(l),copy=splitBody(l);
 const nav=navigation(l);
 const label=nav.example?guide.title+'  /  '+p.name:
   p?(nav.pattern?'Pattern '+numbering(nav.pos+1)+'  /  ':phaseGuide?l.chapter+'  /  ':'')+p.name:
   'Lesson '+numbering(a+1)+' of '+lessons.length+(l.chapter?'  /  '+l.chapter:'');
 return h(React.Fragment,null,
 h(Pager,{nav}),
 h('main',null,
 h(Rail,{nav,progress}),
 h('article',{id:'lesson',tabIndex:-1,className:p?'reader':'reader reading'},
 h('div',{className:'intro'},h('div',{className:'eyebrow'},label),h('h1',null,p?p.question:l.title),p?h('p',null,p.what):h('div',{className:'lead-copy',dangerouslySetInnerHTML:{__html:copy.lead}})),
 p?.exercise?h(Exercise,{p}):p?h(Example,{p}):h(OriginalVisual,{lesson:l}),
 h('div',{className:'deep'},
 ['least-privilege','retrieve-memory'].includes(p?.slug)?detail('Try a different policy',h(Exercise,{p,compact:true})):null,
 p?detail('When to use it',h('p',null,p.when)):null,p?detail('What can go wrong?',h('p',null,p.watch)):null,
 p?detail('Read the full lesson',source(l)):h('div',{className:'original',dangerouslySetInnerHTML:{__html:copy.rest}}),
 h(Completion,{lesson:l,progress}),
 nav.example?h(ExampleLinks,{nav}):h('nav',{className:'lesson-navigation','aria-label':'Original lesson sequence'},a>0?h('a',{href:'#'+keyOf(lessons[a-1])},'← Previous lesson'):h('span',null),a<lessons.length-1?h('a',{href:'#'+keyOf(lessons[a+1])},'Next lesson →'):h('a',{href:guide.next?'../'+guide.next+'/':'../'},guide.next?'Next guide →':'All guides')),
 nav.example?h('a',{className:'open-guide',href:'./#'+keyOf(l)},'Open in '+guide.title+' →'):null,
 p?h('button',{className:'anim',onClick:()=>play(l)},h('svg',{width:19,height:19,viewBox:'0 0 20 20','aria-hidden':true},h('path',{d:'M4 2L17 10 4 18Z',fill:'currentColor'})),'Play original animation'):null))));
}
const directory=by('contents'),animation=by('animation'),scene=by('scene'),list=by('list');
const modes=document.createElement('div');
modes.className='browse-modes';
modes.setAttribute('role','group');
modes.setAttribute('aria-label','Browse by');
list.before(modes);
function openContents(only){
 const current=identify();
 const tabs=only?['Patterns','Lessons','Guides','Examples']:['Lessons','Guides','Examples'];
 function show(mode){
  const allGuides=mode==='Guides',examples=mode==='Examples',patternsOnly=mode==='Patterns';
  const items=allGuides?GUIDE_INDEX:examples?Directory.examples:patternsOnly?tour:lessons;
  const title=allGuides?'All guides':examples?'Interactive examples':guide.title+(patternsOnly?' patterns':' lessons');
  by('ctitle').textContent=allGuides||examples?title:guide.title;
  list.setAttribute('aria-label',title);
  for(const b of modes.children)b.setAttribute('aria-pressed',String(b.textContent===mode));
  list.replaceChildren();
  const progress=Learning.snapshot();
  const exitExamples=new URLSearchParams(location.search).get('from')==='examples';
  items.forEach((item,i)=>{
   const heading=examples && items[i-1]?.guide!==item.guide?item.title:
     mode==='Lessons' && phaseStart(item,i)?item.chapter:null;
   if(heading){
    const group=document.createElement('h3');
    group.className='phase';group.textContent=heading;list.append(group);
   }
   const a=document.createElement('a');
   const local=mode==='Lessons'||patternsOnly;
   const key=local?keyOf(item):item.slug;
   a.href=allGuides?'../'+item.slug+'/':examples?'../'+Directory.link(item):
     (exitExamples?'./':'')+'#'+key;
   a.textContent=numbering(i+1)+'   '+(item.name||item.title);
   const finished=!allGuides && progress.done.has(Learning.id(examples?item.guide:guide.slug,key));
   const badge=allGuides?(progress.count(item)?progress.count(item)+' / '+item.count+' done':item.count+' lessons'):
    finished?'✓ Done':
    mode==='Lessons' && patterns.some(p=>p.id===item.id)?'Try it':'';
   if(badge){
    const tag=document.createElement('span');
    tag.className='try-label';tag.textContent=badge;a.append(tag);
   }
   if(allGuides?item.slug===guide.slug:examples?item.guide===guide.slug && key===keyOf(current):item.id===current.id)
    a.setAttribute('aria-current','page');
   a.onclick=()=>directory.close();
   list.append(a);
  });
  list.scrollTop=0;
  const selected=list.querySelector('[aria-current]');
  if(selected)list.scrollTop=Math.max(0,selected.offsetTop-list.clientHeight/2);
 }
 modes.replaceChildren();
 for(const name of tabs){
  const tab=document.createElement('button');
  tab.type='button';tab.textContent=name;tab.onclick=()=>show(name);modes.append(tab);
 }
 if(!directory.open)directory.showModal();
 show(tabs[0]);
}
function stop(){
 killTimers();
 d3.select(scene).selectAll('*').interrupt().interrupt('out');
 by('stop').disabled=true;
}
function inspect(l){
 stop();scene.replaceChildren();
 const svg=new DOMParser().parseFromString(previews[l.id],'image/svg+xml').documentElement;
 if(svg.localName!=='svg')return play(l);
 scene.dataset.autofitDisabled='true';
 scene.setAttribute('viewBox',svg.getAttribute('viewBox'));
 scene.style.background='#fff';
 Array.from(svg.childNodes).forEach(node=>scene.append(document.importNode(node,true)));
 by('atitle').textContent=l.title;scene.setAttribute('aria-label',l.title);
 if(!animation.open)animation.showModal();
}
function play(l){
 stop();syncC();scene.replaceChildren();scene.style.removeProperty('background');by('stop').disabled=false;
 by('atitle').textContent=l.title;scene.setAttribute('aria-label',l.title);
 if(!animation.open)animation.showModal();
 delete scene.dataset.autofitDisabled;
 const s=d3.select(scene).attr('viewBox','-14 -14 588 588');
 setupDefs(s);scenes[l.id](s,560,560);
 if(scene.dataset.autofitDisabled==='true')return;
 if(window.SvgAutofit)window.SvgAutofit.run(scene);
 finalizeScene(s,{padding:28,minWidth:460,minHeight:440,maxWidth:710,maxHeight:700});
}
function zoom(on){scene.classList.toggle('large',on);by('zoom').textContent=on?'Fit to screen':'Enlarge';}
by('stop').onclick=stop;by('restart').onclick=()=>play(identify());by('zoom').onclick=()=>zoom(!scene.classList.contains('large'));
animation.onclose=()=>{stop();scene.replaceChildren();scene.style.removeProperty('background');zoom(false)};
document.querySelectorAll('dialog .close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
by('directory').onclick=()=>openContents(false);
const setTheme=t=>{document.documentElement.dataset.theme=t;by('theme').setAttribute('aria-label','Switch to '+(t==='light'?'dark':'light')+' theme')};
by('theme').onclick=()=>{const t=document.documentElement.dataset.theme==='light'?'dark':'light';setTheme(t);try{localStorage.setItem('layer-guide',t)}catch{}};
try{if(localStorage.getItem('layer-guide')==='dark')setTheme('dark')}catch{}
const root=ReactDOM.createRoot(by('app'));
function remember(lesson){
 const filters=navigation(lesson).example?Directory.filters():undefined;
 Learning.visit(guide.slug,keyOf(lesson),filters);
}
addEventListener('pageshow',e=>{if(e.persisted)remember(identify())});
function render(entry){
 if(animation.open)animation.close();if(directory.open)directory.close();
 const lesson=identify();
 remember(lesson);
 document.title=(patterns.find(x=>x.id===lesson.id)?.name||lesson.title)+' · '+guide.title+' · Agents, Layer by Layer';
 ReactDOM.flushSync(()=>root.render(h(Reader,{lesson,key:lesson.id})));
 window.scrollTo(0,0);if(!entry)by('lesson').focus({preventScroll:true});
}
addEventListener('hashchange',()=>render(false));addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&animation.open)stop()});
render(true);
})();
