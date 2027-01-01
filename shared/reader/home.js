(()=>{
'use strict';
const h=React.createElement;
const theme=document.getElementById('theme');
function apply(t){document.documentElement.dataset.theme=t;theme.setAttribute('aria-label','Switch to '+(t==='dark'?'light':'dark')+' theme')}
try{apply(localStorage.getItem('layer-guide')==='dark'?'dark':'light')}catch{apply('light')}
theme.addEventListener('click',()=>{const t=document.documentElement.dataset.theme==='dark'?'light':'dark';apply(t);try{localStorage.setItem('layer-guide',t)}catch{}});
function Article({item:f}){return h('a',{className:'news-item',href:f.url,target:'_blank',rel:'noopener noreferrer'},h('div',{className:'news-meta'},h('time',{dateTime:f.date.replace(/\./g,'-')},f.date),h('span',null,f.tag),h('span',null,f.src)),h('h3',null,f.title),h('p',null,f.body),h('span',{className:'news-source'},'Read source ↗'))}
function Home(){
 const counts=[22,16,15,15,19,15,15,15,15];
 const [filter,setFilter]=React.useState('ALL');
 const available=FEED.filter(f=>filter==='ALL'||f.tag===filter);
 return h('main',{className:'home',id:'main'},
 h('section',{className:'home-hero'},h('div',null,h('h1',null,'Understand AI agents, layer by layer.'),h('p',null,'Explore how agents work, how they coordinate, and how to build systems that are reliable in production.'),h('div',{className:'hero-actions'},h('a',{className:'primary',href:'./orchestration/'},'Start learning →'),h('a',{href:'#guides'},'Browse the guides'))),h('img',{src:'assets/agent-orchestration.webp',alt:'A coordinator connects four agent components.',width:960,height:640})),
 h('section',{id:'guides'},h('div',{className:'home-heading'},h('h2',null,'Explore the guides'),h('span',null,'9 guides · 147 lessons')),h('div',{className:'guide-grid'},...GUIDES.map((g,i)=>h('a',{key:g.href,href:g.href,className:'guide-card'},h('div',{className:'guide-meta'},h('span',null,'Guide '+String(i+1).padStart(2,'0')),h('span',null,counts[i]+' lessons')),h('h3',null,g.title),h('p',null,g.desc),h('div',{className:'card-bottom'},h('span',null,g.level),h('span',{'aria-hidden':true},'→')))))),
 h('section',{id:'feed'},h('div',{className:'home-heading'},h('h2',null,'Latest in agents'),h('a',{href:'news-archive.html'},'News archive →')),h('div',{className:'filters',role:'group','aria-label':'Filter news'},...['ALL','FRAMEWORK','INDUSTRY','MODEL','PROTOCOL'].map(tag=>h('button',{key:tag,'aria-pressed':filter===tag,onClick:()=>setFilter(tag)},tag==='ALL'?'All':tag[0]+tag.slice(1).toLowerCase()))),
 available.length?h('div',{className:'news-grid'},...available.map(f=>h(Article,{key:f.url,item:f}))):h('p',{role:'status'},'No recent articles in this category.')));}
function Archive(){const months=[...new Set(ARCHIVE_FEED.map(f=>f.date.slice(0,7)))];return h('main',{className:'home archive'},h('h1',null,'News archive'),h('a',{href:'./#feed'},'← Latest updates'),h('nav',{className:'filters','aria-label':'Archive months'},...months.map(m=>h('a',{key:m,href:'#archive-'+m.replace('.','-')},m))),...months.map(m=>h('section',{key:m,id:'archive-'+m.replace('.','-')},h('h2',null,m),h('div',{className:'news-grid'},...ARCHIVE_FEED.filter(f=>f.date.startsWith(m)).map(f=>h(Article,{key:f.url,item:f}))))))}
ReactDOM.createRoot(document.getElementById('app')).render(h(typeof ARCHIVE_FEED==='undefined'?Home:Archive));
})();
