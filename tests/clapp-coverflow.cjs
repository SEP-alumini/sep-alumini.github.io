const {chromium}=require('playwright');
const fs=require('fs'),path=require('path'),assert=require('assert');
(async()=>{
 const root=process.cwd();
 const browser=await chromium.launch({headless:true});
 const context=await browser.newContext({viewport:{width:1280,height:900}});
 const errors=[];
 await context.route('https://sep-alumini.github.io/**',async route=>{
  const u=new URL(route.request().url());let parts=decodeURIComponent(u.pathname).split('/').filter(Boolean);let repo='sep-alumini.github.io';
  if(['iei','bei','giee','fgdp','pvi','bob-teaching-research'].includes(parts[0]))repo=parts.shift();
  let file=path.join(root,'docs',...parts);if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
  if(!fs.existsSync(file)){errors.push('Missing local route '+u.pathname);return route.fulfill({status:404,body:'missing'});}
  const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.gif':'image/gif','.pdf':'application/pdf'}[path.extname(file)]||'application/octet-stream';
  return route.fulfill({status:200,contentType:mime,body:fs.readFileSync(file)});
 });
 const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
 await page.goto('https://sep-alumini.github.io/sep/bob/',{waitUntil:'networkidle'});
 await page.locator('.is-enhanced').waitFor();
 const active=()=>page.locator('li[data-active="true"]').getAttribute('data-title');
 assert.equal(await active(),'Research');
 await page.getByRole('button',{name:'Next card'}).click();assert.equal(await active(),'BEI');
 await page.locator('.coverflow-stage').focus();await page.keyboard.press('ArrowLeft');assert.equal(await active(),'Research');
 await page.keyboard.press('Home');assert.equal(await active(),'About Bob');
 await page.keyboard.press('End');assert.equal(await active(),'GP257');
 await page.keyboard.press('ArrowRight');assert.equal(await active(),'About Bob');
 await page.keyboard.press('ArrowRight');await page.keyboard.press('ArrowRight');
 await page.screenshot({path:'clapp-desktop.png',fullPage:true});
 await page.setViewportSize({width:390,height:844});
 await page.locator('.coverflow-stage').dispatchEvent('pointerdown',{clientX:290,clientY:350,pointerId:1});
 await page.locator('.coverflow-stage').dispatchEvent('pointerup',{clientX:100,clientY:354,pointerId:1});
 assert.equal(await active(),'BEI');
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
 await page.screenshot({path:'clapp-mobile.png',fullPage:true});
 await page.emulateMedia({reducedMotion:'reduce'});
 assert.equal(await page.locator('.coverflow-stage li').first().evaluate(el=>getComputedStyle(el).transitionDuration),'0s');
 const nojs=await browser.newContext({javaScriptEnabled:false});
 await nojs.route('https://sep-alumini.github.io/**',async route=>{
  const u=new URL(route.request().url());let p=path.join(root,'docs',u.pathname);if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,'index.html');
  if(!fs.existsSync(p))return route.abort();return route.fulfill({path:p,contentType:p.endsWith('.css')?'text/css':'text/html'});
 });
 const fallback=await nojs.newPage();await fallback.goto('https://sep-alumini.github.io/sep/bob/');assert.equal(await fallback.locator('.cover-card').count(),5);assert(await fallback.locator('.quick-links').isVisible());
 assert.deepEqual(errors,[]);console.log('Passed: desktop controls, keyboard/wrap, mobile swipe, no horizontal overflow, reduced motion, JS-free navigation, asset loading.');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
