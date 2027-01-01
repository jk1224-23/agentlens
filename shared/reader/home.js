(()=>{
'use strict';
const h=React.createElement;
const theme=document.getElementById('theme');
function apply(t){document.documentElement.dataset.theme=t;theme.setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' theme')}
try{apply(localStorage.getItem('layer-guide')==='dark'?'dark':'light')}catch{apply('light')}
theme.addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';apply(t);try{localStorage.setItem('layer-guide',t)}catch{}});
function Article({item:f}){return h('a',{className:'news-item',href:f.url,target:'_blank',rel:'noopener noreferrer'},h('div',{className:'news-meta'},h('time',{dateTime:f.date.replace(/\./g,'-')},f.date),h('span',null,f.tag),h('span',null,f.src)),h('h3',null,f.title),h('p',null,f.body),h('span',{className:'news-source'},'Read source ↗'))}
function ExampleList({filters, onFilter}) {
 const matches=Directory.match(filters);
 const active=!!(filters.q || filters.topic);
 const change=values=>onFilter({...filters,...values});
 const clear=()=>onFilter({q:'',topic:''});
 return h('div',{className:'examples-panel'},
  h('div',{className:'example-filters',role:'search','aria-label':'Filter interactive examples'},
   h('label',{className:'search-examples'},
    h('svg',{viewBox:'0 0 24 24',width:19,height:19,fill:'none',stroke:'currentColor',strokeWidth:2,'aria-hidden':true},
     h('circle',{cx:10,cy:10,r:7}),h('path',{d:'m15 15 6 6'})),
    h('input',{type:'search',placeholder:'Search examples',maxLength:100,'aria-label':'Search examples',
      value:filters.q,onChange:e=>change({q:e.target.value})})),
   h('select',{'aria-label':'Filter by guide',value:filters.topic,onChange:e=>change({topic:e.target.value})},
     h('option',{value:''},'All guides'),
     GUIDE_INDEX.map(g=>h('option',{key:g.slug,value:g.slug},g.title+' ('+g.examples.length+')')))),
  h('div',{className:'match-count'},
    h('span',{role:'status','aria-live':'polite','aria-atomic':true},
      matches.length+' of '+Directory.examples.length+' examples'),
    active?h('button',{type:'button',onClick:clear},'Clear filters'):null),
  matches.length?h('div',{className:'guide-grid examples-grid'},
   matches.map(item=>h('a',{key:item.slug,className:'example-card',id:'sample-'+item.slug,
      href:'./'+Directory.link(item,filters)},
    h('span',{className:'example-guide'},item.title),
    h('h3',null,item.name),
    h('p',null,item.question),
    h('span',{className:'play-icon','aria-hidden':true},
      h('svg',{width:18,height:18,viewBox:'0 0 18 18',fill:'currentColor'},h('path',{d:'M5 3.5a1 1 0 0 1 1.5-.85l9 5.5a1 1 0 0 1 0 1.7l-9 5.5a1 1 0 0 1-1.5-.85Z'}))))))
   :h('div',{className:'no-matches'},h('h3',null,'No examples found'),
     h('p',null,'Try a shorter search or clear the filters to see all examples.')));
}

function Meter({value,max,label}){
 return h('progress',{value,max,'aria-label':label},value+' of '+max);
}
function GuideList({progress}){
 return h('div',{className:'guide-grid'},GUIDES.map((g,i)=>{
  const count=progress.count(g);
  const complete=count===g.count;
  return h('a',{key:g.href,href:g.href,className:'guide-card'},
   h('div',{className:'guide-meta'},h('span',null,'Guide '+String(i+1).padStart(2,'0')),
    h('span',{className:complete?'all-done':''},complete?'✓ Complete':progress.blocked?g.count+' lessons':count+' of '+g.count+' complete')),
   h('h3',null,g.title),h('p',null,g.desc),
   progress.blocked?null:h(Meter,{value:count,max:g.count,label:g.title+' lessons completed'}),
   h('div',{className:'card-bottom'},h('span',null,g.level),h('span',{'aria-hidden':true},'→')));
 }));
}
function ProgressSummary({progress}){
 const dialog=React.useRef(null);
 if(progress.blocked)return h('p',{className:'storage-note'},'Progress can’t be saved in this browser.');
 const count=progress.done.size;
 return h('div',{className:'progress-summary'},
  h('div',{className:'total-progress'},
   h('strong',null,count===progress.total?'All '+progress.total+' lessons complete':count+' of '+progress.total+' lessons complete'),
   h(Meter,{value:count,max:progress.total,label:'Total lessons completed'})),
  h('div',{className:'local-note'},'Saved in this browser',
   count||progress.last?h('button',{type:'button',className:'reset-progress','aria-haspopup':'dialog',
    onClick:()=>dialog.current.showModal()},'Reset progress'):null),
  h('dialog',{ref:dialog,className:'reset-dialog','aria-labelledby':'reset-title', 'aria-describedby':'reset-info'},
   h('h2',{id:'reset-title'},'Reset learning progress?'),
   h('p',{id:'reset-info'},'This removes your last lesson and completed lessons from this browser. Your theme stays the same.'),
   h('div',null,h('button',{type:'button',onClick:()=>dialog.current.close()},'Cancel'),
    h('button',{type:'button',className:'confirm-reset',onClick:()=>{
     dialog.current.close();progress.reset();
     document.querySelector('.library-tabs a[aria-current]')?.focus({preventScroll:true});
    }},'Reset progress'))));
}
function Library({progress}) {
 const readRoute=()=>({
  view:location.hash==='#examples' || location.hash.startsWith('#sample-')?'examples':'guides',
  filters:Directory.filters()
 });
 const [{view,filters},setRoute]=React.useState(readRoute);
 const showingExamples=view==='examples';
 const area=React.useRef(null);
 // Hash links work on a fresh page as well as when returning from a lesson.
 React.useLayoutEffect(()=>{
  function navigate(){
   const route=readRoute();
   setRoute(route);
   requestAnimationFrame(()=>{
    if(location.hash==='#feed') return document.getElementById('feed')?.scrollIntoView();
    if(route.view!=='examples' && location.hash!=='#guides') return;
    // Native fragment navigation and keyboard focus should target the same card.
    const selected=location.hash.startsWith('#sample-') && document.getElementById(location.hash.slice(1));
    if(selected){
     selected.focus({preventScroll:true});
     selected.scrollIntoView({block:'center'});
    } else area.current?.scrollIntoView();
   });
  }
  navigate();
  addEventListener('hashchange',navigate);
  return ()=>removeEventListener('hashchange',navigate);
 },[]);
 function updateFilters(next) {
  history.replaceState(null,'',location.pathname+Directory.home(next));
  setRoute({view:'examples',filters:next});
 }
 return h('section',{id:'guides',className:'learning',ref:area,'aria-label':'Learning library'},
  h('nav',{id:'examples',className:'library-tabs','aria-label':'Browse learning material'},
    h('a',{href:'#guides','aria-current':!showingExamples?'page':undefined},
     'All guides',h('span',null,GUIDES.length)),
    h('a',{href:'#examples','aria-current':showingExamples?'page':undefined},
     'Interactive examples',h('span',null,Directory.examples.length))),
  showingExamples?h(ExampleList,{filters,onFilter:updateFilters}):h(React.Fragment,null,h(ProgressSummary,{progress}),h(GuideList,{progress})));
}

function Hero({last}){
 return h('section',{className:'home-hero'+(last?' returning':'')},
  h('div',null,h('h1',null,'Understand AI agents, layer by layer.'),
   last?h('div',{className:'resume-detail'},
    h('div',{className:'resume-guide'},last.group.title+' · Lesson '+(last.index+1)+' of '+last.group.count),
    h('h2',null,last.title)):
    h('p',null,'Explore how agents work and how to build reliable systems with nine visual guides, '+
     GUIDE_INDEX.reduce((n,g)=>n+g.count,0)+' lessons and '+Directory.examples.length+' interactive examples.'),
   h('div',{className:'hero-actions'},
    h('a',{className:'primary',href:last?last.href:'./orchestration/'},
     last?'Continue learning →':'Start learning →'),
    h('a',{href:'#examples'},'Try an example'))),
  h('img',{src:'assets/agent-orchestration.webp',alt:'A coordinator connects four agent components.',width:960,height:640}));
}
function Freshness({date}){
 // Article dates are calendar days. Compare them to the publication schedule in New York.
 const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York'}).format(new Date());
 const [today,setToday]=React.useState(day);
 React.useEffect(()=>{
  const refresh=()=>setToday(day());
  window.addEventListener('pageshow',refresh);
  document.addEventListener('visibilitychange',refresh);
  return ()=>{
   window.removeEventListener('pageshow',refresh);
   document.removeEventListener('visibilitychange',refresh);
  };
 },[]);
 const iso=date?.replaceAll('.','-');
 const published=Date.parse(iso);
 if(!Number.isFinite(published))return h('p',{className:'freshness overdue',role:'status'},'Latest publication date unavailable.');
 const stale=Date.parse(today)-published>7*86400000;
 const formatted=new Date(published).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'});
 return h('div',{className:'freshness'+(stale?' overdue':''),role:'status'},
  h('span',null,'Latest story · ',h('time',{dateTime:iso},formatted)),
  h('span',null,stale?'No new stories in the past week':'Reviewed weekly'));
}
function News(){
 const [filter,setFilter]=React.useState('ALL');
 const available=FEED.filter(f=>filter==='ALL'||f.tag===filter);
 const counts=new Map([['ALL',FEED.length]]);
 for(const {tag} of FEED)counts.set(tag,(counts.get(tag)||0)+1);
 const tags=['ALL','FRAMEWORK','INDUSTRY','MODEL','PROTOCOL'].filter(t=>counts.get(t));
 const latest=FEED.map(f=>f.date).sort().pop();
 return h('section',{id:'feed'},
  h('div',{className:'home-heading'},h('h2',null,'Latest in agents'),h('a',{href:'news-archive.html'},'News archive →')),
  h(Freshness,{date:latest}),
  h('div',{className:'filters',role:'group','aria-label':'Filter news'},
   tags.map(tag=>h('button',{key:tag,type:'button','aria-pressed':filter===tag,onClick:()=>setFilter(tag)},
    tag[0]+tag.slice(1).toLowerCase(),h('span',null,counts.get(tag))))),
  available.length?h('div',{className:'news-grid'},available.map(f=>h(Article,{key:f.url,item:f}))):
    h('p',{role:'status'},'No recent stories. Browse the news archive for earlier coverage.'));
}
function Home(){
 const progress=Learning.useProgress();
 return h('main',{className:'home',id:'main'},h(Hero,{last:progress.last}),h(Library,{progress}),h(News));
}
function Archive(){const months=[...new Set(ARCHIVE_FEED.map(f=>f.date.slice(0,7)))];return h('main',{className:'home archive'},h('h1',null,'News archive'),h('a',{href:'./#feed'},'← Latest updates'),h('nav',{className:'filters','aria-label':'Archive months'},...months.map(m=>h('a',{key:m,href:'#archive-'+m.replace('.','-')},m))),...months.map(m=>h('section',{key:m,id:'archive-'+m.replace('.','-')},h('h2',null,m),h('div',{className:'news-grid'},...ARCHIVE_FEED.filter(f=>f.date.startsWith(m)).map(f=>h(Article,{key:f.url,item:f}))))))}
ReactDOM.createRoot(document.getElementById('app')).render(h(typeof ARCHIVE_FEED==='undefined'?Home:Archive));
})();
