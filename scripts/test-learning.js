'use strict';
const assert=require('node:assert/strict');

// A new reader starts with no history, independent of the illustration checks.
module.exports=async function checkLearningAndNews(browser,base){
  const context=await browser.createBrowserContext();
  try{
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    const open=async (url,selector)=>{
      await page.goto(base+url);
      await page.waitForSelector(selector);
    };
    const follow=selector=>Promise.all([page.waitForNavigation(),page.click(selector)]);
    const total=()=>page.$eval('.total-progress progress',e=>[e.value,e.max]);
    const toggle=async on=>{
      await page.click('.mark-complete');
      await page.waitForSelector('.mark-complete[aria-pressed="'+on+'"]');
    };
    await page.setViewport({width:390,height:844});
    await open('','.guide-card');
    assert.deepEqual(await total(),[0,147]);
    assert.equal(await page.$('.resume-guide'),null);
    const path='memory/?from=examples&topic=memory#memory-rings';
    await open(path,'.mark-complete');
    assert.equal(await page.$eval('.mark-complete',b=>b.getAttribute('aria-pressed')),'false');
    await toggle(true);
    await open('','.resume-guide');
    assert.equal(await page.$eval('.hero-actions .primary',a=>a.href),base+path);
    assert.deepEqual(await total(),[1,147]);
    await follow('.hero-actions .primary');
    await page.waitForSelector('.mark-complete[aria-pressed=true]');
    assert.equal(await page.$eval('.line .num',e=>e.textContent),'2 / 4');
    await follow('.open-guide');
    await page.waitForSelector('.mark-complete[aria-pressed=true]');
    await toggle(false);
    await toggle(true);
    await open('orchestration/?step=13','.mark-complete');
    await toggle(true);
    await page.setViewport({width:1360,height:840});
    await open('','.resume-guide');
    assert.deepEqual(await total(),[2,147]);
    assert.equal(await page.$eval('.hero-actions .primary',a=>a.hash),'#human-review');
    assert.equal(await page.$$eval('.guide-card progress',list=>list.length),9);
    assert.equal(await page.$$eval('.guide-card progress',list=>list.filter(e=>e.value===1).length),2);
    await page.click('.reset-progress');
    await page.keyboard.press('Escape');
    assert.deepEqual(await total(),[2,147]);
    await page.click('.reset-progress');
    await page.click('.confirm-reset');
    await page.waitForSelector('.reset-progress',{hidden:true});
    await page.reload();
    await page.waitForSelector('.total-progress');
    assert.deepEqual(await total(),[0,147]);
    assert.equal(await page.$('.resume-guide'),null);

    const stories=await page.evaluate(()=>FEED);
    assert.equal(stories.length,10);
    const latest=stories[0].date.replaceAll('.','-');
    const byTag=stories.reduce((map,f)=>{map[f.tag]=(map[f.tag]||0)+1;return map},{});
    const buttons=await page.$$('#feed .filters button');
    assert.equal(buttons.length,Object.keys(byTag).length+1);
    for(const button of buttons){
      const [tag,number]=await button.evaluate(b=>[b.firstChild.textContent.toUpperCase(),Number(b.lastChild.textContent)]);
      assert.equal(number,tag==='ALL'?stories.length:byTag[tag]);
      await button.click();
      await page.waitForFunction(n=>document.querySelectorAll('.news-item').length===n,{},number);
      const urls=await page.$$eval('.news-item',list=>list.map(e=>e.href));
      assert.deepEqual(urls,stories.filter(x=>tag==='ALL'||x.tag===tag).map(x=>new URL(x.url).href));
      assert.equal(await page.$eval('.freshness time',t=>t.dateTime),latest);
    }
    await open('news-archive.html','.news-item');
    const archive=await page.evaluate(()=>ARCHIVE_FEED);
    const all=stories.concat(archive);
    assert.equal(new Set(all.map(x=>x.url)).size,all.length);
    assert.ok(all.every((row,i)=>!i||row.date<=all[i-1].date));
    // Check both sides of the seven-day threshold, independent of today's date.
    for(const days of [7,8]){
      const clockPage=await context.newPage();
      await clockPage.evaluateOnNewDocument(now=>{
        const RealDate=Date;
        window.Date=class extends RealDate {
          constructor(...args){super(...(args.length?args:[now]))}
          static now(){return now}
        };
      },Date.parse(latest+'T17:00:00Z')+days*86400000);
      await clockPage.goto(base);
      await clockPage.waitForSelector('.freshness');
      assert.equal(await clockPage.$eval('.freshness',e=>e.classList.contains('overdue')),days>7);
      await clockPage.close();
    }
    assert.deepEqual(errors,[]);
    console.log('Resume, completion, reset, archive, category counts and news freshness passed.');
  }finally{await context.close()}
};
