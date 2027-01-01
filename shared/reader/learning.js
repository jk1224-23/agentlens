// The same lesson has one key in the full guide, pattern tour and example directory.
const Learning = (() => {
 'use strict';
 const storageKey='agents-layer-by-layer.learning.v1';
 const id=(slug,key)=>slug+'/'+key;
 const records=new Map();
 for(const group of GUIDE_INDEX){
  group.steps.forEach(({key,title},index)=>{
   records.set(id(group.slug,key),{group,key,title,index});
  });
 }
 const empty=()=>({done:[],last:null});
 let blocked=false;
 function read(){
  let data;
  try{data=localStorage.getItem(storageKey)}
  catch{blocked=true;return empty()}
  try{
   const parsed=JSON.parse(data);
   const done=Array.isArray(parsed?.done)?parsed.done.filter(k=>records.has(k)):[];
   return {done:[...new Set(done)],last:records.has(parsed?.last?.id)?parsed.last:null};
  }catch{return empty()}
 }
 function write(state){
  try{
   if(state) localStorage.setItem(storageKey,JSON.stringify(state));
   else localStorage.removeItem(storageKey);
   blocked=false;
  }catch{blocked=true}
 }
 function visit(slug,key,filters){
  const state=read();
  state.last={id:id(slug,key),filters};
  write(state);
 }
 // Build links exclusively from the current catalog, even for old or damaged browser data.
 function resume(last){
  const row=records.get(last?.id);
  if(!row)return null;
  const {group,key}=row;
  let href='./'+group.slug+'/#'+key;
  const f=last.filters;
  if(typeof f?.q==='string' && typeof f.topic==='string'){
   const filters={topic:f.topic,q:f.q.slice(0,100)};
   const item=Directory.match(filters).find(x=>x.guide===group.slug && x.slug===key);
   if(item)href='./'+Directory.link(item,filters);
  }
  return {...row,href};
 }
 function snapshot(){
  const state=read(),done=new Set(state.done);
  const count=group=>group.steps.filter(step=>done.has(id(group.slug,step.key))).length;
  return {done,count,blocked,total:records.size,last:resume(state.last)};
 }
 function useProgress(){
  const [progress,setProgress]=React.useState(snapshot);
  React.useEffect(()=>{
   const refresh=()=>setProgress(snapshot());
   const sync=e=>{if(!e.key||e.key===storageKey)refresh()};
   window.addEventListener('storage',sync);
   window.addEventListener('pageshow',refresh);
   return ()=>{
    window.removeEventListener('storage',sync);
    window.removeEventListener('pageshow',refresh);
   };
  },[]);
  function toggle(key){
   const state=read();
   const done=new Set(state.done);
   if(done.has(key))done.delete(key);else done.add(key);
   write({...state,done:[...done]});
   setProgress(snapshot());
  }
  function reset(){
   write(null);
   setProgress(snapshot());
  }
  return {...progress,toggle,reset};
 }
 return {id,visit,snapshot,useProgress};
})();
