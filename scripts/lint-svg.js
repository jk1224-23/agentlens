#!/usr/bin/env node
'use strict';
require('node:child_process').execFileSync(process.execPath, [require.resolve('./index-examples'), '--check']);
const puppeteer = require('puppeteer');
const assert = require('node:assert/strict');
const guides = {orchestration:22, engineering:16, evaluation:15, memory:15, safety:19,
  monitoring:15, governance:15, advanced:15, capstone:15};
const sizes = [[1360,840],[1024,768],[844,390],[390,844],[320,700]];
const base = 'http://localhost:8000/';
const fixed = {orchestration:[17], engineering:[5,15], evaluation:[5,9,12], memory:[10,11,13]};

// Run in the page. Compare real text rectangles in both the enlarged preview and playback.
async function checkGuide(theme, width, fixedScenes) {
  const one = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const click = s => one(s).click();
  const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
  const check = (value, msg) => {
    if (!value) throw new Error(guide.slug + location.hash + ' (' + width + ', ' + theme + ') ' + msg);
  };
  function labels() {
    const texts = all('#scene text').filter(n => n.textContent.trim());
    check(texts.length, 'empty diagram');
    const bounds = one('#scene').getBoundingClientRect();
    const rects = texts.map(t => t.getBoundingClientRect());
    rects.forEach((a, i) => {
      check(a.left >= bounds.left-1 && a.right <= bounds.right+1 &&
        a.top >= bounds.top-1 && a.bottom <= bounds.bottom+1, 'clipped ' + texts[i].textContent);
      for (let j=0; j<i; j++) {
        const b = rects[j];
        const area = Math.max(0, Math.min(a.right,b.right)-Math.max(a.left,b.left)) *
          Math.max(0, Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top));
        check(area <= 3, 'overlap between ' + texts[i].textContent + ' and ' + texts[j].textContent);
      }
    });
  }
  if (document.documentElement.dataset.theme !== theme) click('#theme');
  check(document.documentElement.dataset.theme === theme, 'theme');
  click('#directory');
  check(one('#list').getAttribute('aria-label') === guide.title+' lessons', 'directory name');
  const links = all('#list a').map(a => a.hash);
  check(new Set(links).size === lessons.length, 'duplicate directory link');
  if (['advanced','capstone'].includes(guide.slug)) check(all('#list .phase').length === 5, 'phases');
  one('#contents').close();
  let examples = 0;
  for (const [i,l] of lessons.entries()) {
    const p = patterns.find(x => x.id === l.id);
    const hash = '#' + (p?.slug || 'lesson-'+l.id);
    check(links[i] === hash, 'lesson order');
    if (location.hash !== hash) await new Promise(resolve => {
      addEventListener('hashchange', resolve, {once:true});
      location.hash = hash;
    });
    check(one('article h1').textContent === (p?.question || l.title), 'lesson title');
    if (p) {
      examples++;
      if (p.exercise) check(one('[data-example]')?.dataset.example === p.slug, 'missing exercise');
      else check(all('.node').length === p.nodes.length, 'incomplete illustration');
    } else {
      await one('.preview-button img').decode();
    }
    check(document.documentElement.scrollWidth <= innerWidth+1, 'page overflow');
    if (width === 390 && !p) {
      click('.preview-button');
      await Promise.resolve();
      labels();
      one('#animation').close();
      await frame();
    }
    if ((width === 1360 && theme === 'light') || (width === 390 && theme === 'dark')) {
      click('.anim, .original-visual .cta');
      await Promise.resolve();
      check(one('#animation').open && all('#scene *').length > 3, 'missing scene');
      if (fixedScenes.includes(l.id)) {
        labels();
        click('#zoom');
        labels();
      }
      one('#animation').close();
      await frame();
    }
  }
  return {count:lessons.length, examples};
}

async function checkExercises(page) {
  const open = async (route, selector = '.exercise') => {
    await page.goto(base + route);
    await page.waitForSelector(selector);
  };
  const press = async name => {
    const found = await page.evaluate(name => {
      const b = [...document.querySelectorAll('.exercise button')].find(el=>el.textContent===name);
      if (!b || b.disabled) return false;
      b.click();
      return true;
    }, name);
    assert.ok(found, 'button ' + name);
  };
  const result = async expected => assert.ok(
    await page.$eval('.exercise .result', (el,s)=>el.innerText.includes(s), expected), expected);
  await open('orchestration/#tool-use');
  await press('Another customer’s'); await press('Next step'); await result('Stopped before the call');
  await press('My order');
  for (let i=0; i<3; i++) await press('Next step');
  await result('due Friday');
  await open('safety/#prompt-injection');
  await press('As instructions'); await result('Email blocked');
  await press('Skip the check'); await result('Unwanted email simulated');
  await open('safety/#human-oversight');
  await press('Decline'); await result('Refund declined');
  await press('Reset decision'); await press('Approve'); await result('Approval recorded');
  await press('Interrupt'); await result('Pause on an exception');
  await open('memory/#memory-rings');
  await press('Procedural'); await result('Verify the order');
  await open('memory/#context-window');
  await press('Summarize'); await result('30 units free');
  await press('Essentials only'); await result('45 units free');
  await open('safety/#least-privilege', 'summary');
  await page.click('summary'); await press('Shared account'); await result('Clinic B');
  await open('memory/#retrieve-memory', 'summary');
  await page.click('summary'); await press('Raw ranking'); await result('Restricted source returned');
  for (const [query,title] of [['?step=13','Who can authorize the action?'],
    ['?step=13#tool-use','Who actually calls the tool?'],['?step=999','When should an agent stop searching?']]) {
    await open('orchestration/'+query,'article h1');
    assert.equal(await page.$eval('article h1',e=>e.textContent),title);
  }
}

async function checkDirectory(page) {
  await page.goto(base+'#examples');
  await page.waitForSelector('.example-card');
  const cards = await page.$$eval('.example-card', rows=>rows.map(row=>({
    url:row.href, title:row.querySelector('p').textContent
  })));
  assert.equal(new Set(cards.map(c=>c.url)).size,25);
  const count = n=>page.waitForFunction(n=>document.querySelectorAll('.example-card').length===n,{},n);
  await page.select('.example-filters select','memory');
  await count(4);
  await page.type('.example-filters input','rings');
  await count(1);
  const follow = selector=>Promise.all([page.waitForNavigation({waitUntil:'domcontentloaded'}),page.click(selector)]);
  await follow('#sample-memory-rings');
  await page.waitForSelector('.back-results');
  assert.equal(await page.$eval('.line .num',el=>el.textContent),'1 / 1');
  await follow('.back-results');
  await count(1);
  assert.equal(new URL(page.url()).hash,'#sample-memory-rings');
  await page.waitForFunction(()=>document.activeElement.id==='sample-memory-rings');
  assert.equal(await page.$eval('.example-filters input',el=>el.value),'rings');
  await page.type('.example-filters input','zzz');
  await page.waitForSelector('.no-matches');
  await page.click('.match-count button');
  await count(25);
  for (const [i,card] of cards.entries()) {
    await page.goto(card.url);
    await page.waitForFunction(title=>document.querySelector('article h1')?.textContent===title,{},card.title);
    const state=await page.evaluate(()=>({
      position:document.querySelector('.line .num').textContent,
      previous:document.querySelector('.line .previous')?.href,
      next:document.querySelector('.line .next')?.href
    }));
    assert.equal(state.position,(i+1)+' / 25');
    assert.equal(state.previous,cards[i-1]?.url);
    assert.equal(state.next,cards[i+1]?.url);
  }
  await page.click('#directory');
  await page.click('.browse-modes button:nth-child(2)');
  assert.equal(await page.$$eval('#list a',a=>a.length),9);
  await page.click('.browse-modes button:nth-child(3)');
  assert.equal(await page.$$eval('#list a',a=>a.length),25);
  await page.keyboard.press('Escape');
}

(async () => {
  const browser = await puppeteer.launch({headless:true,args:['--no-sandbox']});
  const page = await browser.newPage(), errors = [];
  page.on('pageerror', e=>errors.push(e.message));
  try {
    let total=0;
    for (const [width,height] of sizes) {
      await page.setViewport({width,height});
      for (const theme of ['light','dark']) {
        await page.goto(base);
        await page.waitForSelector('.guide-card');
        await page.evaluate(t=>{if(document.documentElement.dataset.theme!==t) document.querySelector('#theme').click()},theme);
        assert.equal(await page.$$eval('.guide-card',a=>a.length),9);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'catalog overflow');
        await page.click('.library-tabs a[href="#examples"]');
        await page.waitForSelector('.example-card');
        assert.equal(await page.$$eval('.example-card',a=>a.length),25);
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'example grid overflow');
        let examples=0;
        for (const [slug,count] of Object.entries(guides)) {
          await page.goto(base+slug+'/');
          await page.waitForSelector('article h1');
          const result = await page.evaluate(checkGuide,theme,width,fixed[slug] || []);
          assert.equal(result.count,count,slug+' lesson count');
          total+=count;
          examples+=result.examples;
        }
        assert.equal(examples,25);
        console.log(width+'×'+height+' '+theme+' passed');
      }
    }
    await checkExercises(page);
    await checkDirectory(page);
    await require('./test-learning')(browser,base);
    assert.equal(total,1470);
    assert.deepEqual(errors,[]);
    console.log('All 1,470 lesson layouts, diagrams and exercises passed.');
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
