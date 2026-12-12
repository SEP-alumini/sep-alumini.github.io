const {chromium}=require('playwright');
const {PNG}=require('pngjs');
const fs=require('fs'),path=require('path'),assert=require('assert');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const mime={'.html':'text/html','.css':'text/css','.js':'text/javascript','.png':'image/png','.jpg':'image/jpeg','.gif':'image/gif'};
 const originals={'/sep/jon/index.html':'jon','/sep/prof/index.html':'prof','/sep/jon/family/jos/index.html':'jos'};
 async function context(original=false){
  const c=await browser.newContext({viewport:{width:1280,height:900}});
  await c.addInitScript(()=>{window.setTimeout=()=>0;window.setInterval=()=>0;});
  await c.route('**/*',async route=>{
   const u=new URL(route.request().url());
   if(!['sep-alumini.github.io','sep.stanford.edu','sepwww.stanford.edu'].includes(u.hostname))return route.abort();
   let pathname=decodeURIComponent(u.pathname).replace('/data/media/public/sep/','/sep/').replace(/\/{2,}/g,'/');
   let p=path.join(process.cwd(),'docs',pathname);
   if(original&&originals[pathname])p=path.join(process.cwd(),'tests/original-pages',originals[pathname]+'.html');
   if(fs.existsSync(p)&&fs.statSync(p).isDirectory())p=path.join(p,'index.html');
   if(!fs.existsSync(p))return route.abort();
   return route.fulfill({path:p,contentType:mime[path.extname(p).toLowerCase()]||'application/octet-stream'});
  });return c;
 }
 const c=await context();const page=await c.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('https://sep-alumini.github.io/index.html',{waitUntil:'networkidle'});
 assert.equal(await page.locator('h1').innerText(),'People, ideas,\nand discoveries.');
 for(const id of ['people','books','research','history'])assert.equal(await page.locator('#'+id).count(),1);
 assert.equal(await page.locator('.cover-card').count(),6);
 assert(await page.locator('.hero img').evaluate(img=>img.complete&&img.naturalWidth>0));
 assert.equal(await page.locator('[data-active="true"]').getAttribute('data-title'),'PVI');
 await page.getByRole('button',{name:'Next book'}).click();assert.equal(await page.locator('[data-active="true"]').getAttribute('data-title'),'BEI');
 await page.locator('.coverflow-stage').focus();await page.keyboard.press('Home');assert.equal(await page.locator('[data-active="true"]').getAttribute('data-title'),'FGDP');
 await page.screenshot({path:'alumni-desktop.png',fullPage:true,animations:'disabled'});
 await page.setViewportSize({width:390,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 await page.locator('.coverflow-stage').dispatchEvent('pointerdown',{clientX:290,clientY:350,pointerId:1});await page.locator('.coverflow-stage').dispatchEvent('pointerup',{clientX:90,clientY:350,pointerId:1});assert.equal(await page.locator('[data-active="true"]').getAttribute('data-title'),'IEI');
 await page.screenshot({path:'alumni-mobile.png',fullPage:true,animations:'disabled'});assert.deepEqual(errors,[]);
 const beforeContext=await context(true),afterContext=await context(false);
 const before=await beforeContext.newPage(),after=await afterContext.newPage();
 for(const [url,label] of Object.entries(originals)){
  await before.goto('https://sep-alumini.github.io'+url,{waitUntil:'networkidle'});await after.goto('https://sep-alumini.github.io'+url,{waitUntil:'networkidle'});
  // Animated GIF frames vary with capture timing; their files are checked byte-for-byte separately.
  const a=await before.screenshot({path:`preservation-${label}-original.png`,animations:'disabled',mask:[before.locator('img[src$=".gif" i]')]});const b=await after.screenshot({path:`preservation-${label}-migrated.png`,animations:'disabled',mask:[after.locator('img[src$=".gif" i]')]});
  const pa=PNG.sync.read(a),pb=PNG.sync.read(b);assert.equal(pa.width,pb.width);assert.equal(pa.height,pb.height);
  let changed=0;for(let i=0;i<pa.data.length;i+=4)if(pa.data[i]!==pb.data[i]||pa.data[i+1]!==pb.data[i+1]||pa.data[i+2]!==pb.data[i+2])changed++;
  // Chromium may vary a handful of antialiased edge pixels between identical documents.
  assert(changed<=100,`${label}: ${changed} pixels differ (maximum 100 of ${pa.width*pa.height})`);
  console.log(`${label}: ${changed} differing pixels out of ${pa.width*pa.height}, excluding animated GIF regions.`);
 }
 console.log('Passed: alumni navigation, six-book carousel, desktop/mobile, hero asset, no overflow or JS errors; Jon, Prof, Jos first-viewport preservation checks (100-pixel tolerance, animated GIF regions masked).');
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
