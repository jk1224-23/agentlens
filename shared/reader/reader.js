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
function Reader({lesson:l}){
 const p=patterns.find(p=>p.id===l.id),idx=tour.indexOf(p),a=lessons.indexOf(l),copy=splitBody(l);
 const patternNavigation=idx>=0&&guide.slug==='orchestration';
 const seq=patternNavigation?tour:lessons,pos=patternNavigation?idx:a;
 const next=seq[(pos+1)%seq.length];
 return h(React.Fragment,null,
 h('div',{className:'sub'},h('div',{className:'line'},
 h('button',{className:'select',onClick:()=>openContents(!!patternNavigation)},guide.title,h('svg',{width:16,height:16,viewBox:'0 0 16 16',fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},h('path',{d:'M3 6L8 11L13 6'}))),
 h('span',{className:'num'},(pos+1)+' / '+seq.length),
 h('a',{className:'next',href:'#'+keyOf(next)},pos===seq.length-1?(patternNavigation?'First pattern':'First lesson'):(patternNavigation?'Next pattern':'Next lesson')))),
 h('main',null,
 h('nav',{className:'rail','aria-label':guide.title+(patternNavigation?' patterns':' lessons')},
  h('div',{className:'eyebrow'},guide.title),...seq.map((q,i)=>h(React.Fragment,{key:keyOf(q)},
   phaseStart(q,i)?h('strong',{className:'phase'},q.chapter):null,
   h('a',{href:'#'+keyOf(q),'aria-current':q.id===l.id?'page':undefined},h('span',null,numbering(i+1)),q.name||q.title)))),
 h('article',{id:'lesson',tabIndex:-1,className:p?'reader':'reader reading'},
 h('div',{className:'intro'},h('div',{className:'eyebrow'},p?(patternNavigation?'Pattern '+numbering(idx+1)+'  /  ':phaseGuide?l.chapter+'  /  ':'')+p.name:'Lesson '+numbering(a+1)+' of '+lessons.length+(l.chapter?'  /  '+l.chapter:'')),h('h1',null,p?p.question:l.title),p?h('p',null,p.what):h('div',{className:'lead-copy',dangerouslySetInnerHTML:{__html:copy.lead}})),
 p?.exercise?h(Exercise,{p}):p?h(Example,{p}):h(OriginalVisual,{lesson:l}),
 h('div',{className:'deep'},
 ['least-privilege','retrieve-memory'].includes(p?.slug)?detail('Try a different policy',h(Exercise,{p,compact:true})):null,
 p?detail('When to use it',h('p',null,p.when)):null,p?detail('What can go wrong?',h('p',null,p.watch)):null,
 p?detail('Read the full lesson',source(l)):h('div',{className:'original',dangerouslySetInnerHTML:{__html:copy.rest}}),
 h('nav',{className:'lesson-navigation','aria-label':'Original lesson sequence'},a>0?h('a',{href:'#'+keyOf(lessons[a-1])},'← Previous lesson'):h('span',null),a<lessons.length-1?h('a',{href:'#'+keyOf(lessons[a+1])},'Next lesson →'):h('a',{href:guide.next?'../'+guide.next+'/':'../'},guide.next?'Next guide →':'All guides')),
 p?h('button',{className:'anim',onClick:()=>play(l)},h('svg',{width:19,height:19,viewBox:'0 0 20 20','aria-hidden':true},h('path',{d:'M4 2L17 10 4 18Z',fill:'currentColor'})),'Play original animation'):null))));
}
const directory=by('contents'),animation=by('animation'),scene=by('scene'),list=by('list');
function openContents(only){
 by('ctitle').textContent=only?guide.title+' examples':'All '+lessons.length+' lessons';
 list.replaceChildren();
 list.setAttribute('aria-label',guide.title+(only?' examples':' lessons'));
 (only?tour:lessons).forEach((item,i)=>{
 if(phaseStart(item,i)){
  const heading=document.createElement('h3');
  heading.className='phase'; heading.textContent=item.chapter; list.append(heading);
 }
 const a=document.createElement('a');a.href='#'+keyOf(item);
 a.textContent=numbering(i+1)+'   '+(only?item.name:item.title);
 if(!only && patterns.some(p=>p.id===item.id)){
  const tag=document.createElement('span');
  tag.className='try-label';tag.textContent='Try it';a.append(tag);
 }
 if(item.id===identify().id)a.setAttribute('aria-current','page');
 a.onclick=()=>directory.close();list.append(a);
 });
 directory.showModal();list.scrollTop=0;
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
function render(entry){
 if(animation.open)animation.close();if(directory.open)directory.close();
 const lesson=identify();
 document.title=(patterns.find(x=>x.id===lesson.id)?.name||lesson.title)+' · '+guide.title+' · Agents, Layer by Layer';
 ReactDOM.flushSync(()=>root.render(h(Reader,{lesson,key:lesson.id})));
 window.scrollTo(0,0);if(!entry)by('lesson').focus({preventScroll:true});
}
addEventListener('hashchange',()=>render(false));addEventListener('pagehide',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&animation.open)stop()});
render(true);
})();
