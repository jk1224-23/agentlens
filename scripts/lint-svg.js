#!/usr/bin/env node
'use strict';
// Regression coverage for every lesson route and original illustration.
const puppeteer=require('puppeteer');
const assert=require('node:assert/strict');
const guides={orchestration:22,engineering:16,evaluation:15,memory:15,safety:19,monitoring:15,governance:15,advanced:15,capstone:15};
const sizes=[[1360,840],[1024,768],[844,390],[390,844],[320,700]];
(async()=>{
 const browser=await puppeteer.launch({headless:true,args:['--no-sandbox']});
 const page=await browser.newPage(), errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 try {
  let total=0;
  for(const [width,height] of sizes){
   await page.setViewport({width,height});
   await page.goto('http://localhost:8000/');
   await page.waitForSelector('.guide-card');
   assert.equal(await page.$$eval('.guide-card',a=>a.length),9);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'catalog overflow');
   for(const [slug,count] of Object.entries(guides)){
    await page.goto('http://localhost:8000/'+slug+'/');
    await page.waitForSelector('article h1');
    const routes=await page.evaluate(()=>lessons.map(l=>{
     const p=patterns.find(p=>p.id===l.id);return {key:p?.slug||'lesson-'+l.id,title:p?.question||l.title}
    }));
    assert.equal(routes.length,count,slug+' lesson count');
    for(const lesson of routes){
     await page.evaluate(key=>{location.hash=key},lesson.key);
     await page.waitForFunction(t=>document.querySelector('article h1')?.textContent===t,{},lesson.title);
     assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),slug+'/'+lesson.key+' overflow at '+width);
     if(width===1360){
      await page.click('.anim, .original-visual .cta');
      await page.waitForFunction(()=>document.querySelector('#animation').open&&document.querySelectorAll('#scene *').length>3);
      await page.click('#animation .close');
     }
     total++;
    }
   }
   console.log(width+'×'+height+': 147 lesson routes passed');
  }
  assert.equal(total,735);assert.deepEqual(errors,[]);
  console.log('All 735 lesson/viewport combinations passed.');
 } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
