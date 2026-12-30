// 自查：桌面/移动端、明暗主题、全屏查看各截一张，并报告脚本错误与外部请求。
// 用法：node scripts/inspect.cjs <page.html> <输出目录>
const path=require('node:path');
const fs=require('node:fs');
const {chromium}=require('playwright');
(async()=>{
  const [file,outDir]=process.argv.slice(2);
  fs.mkdirSync(outDir,{recursive:true});
  const url='file://'+path.resolve(file);
  const browser=await chromium.launch();
  const problems=[];
  const shot=async(name,{width=1440,height=900,theme='light',action}={})=>{
    const page=await browser.newPage({viewport:{width,height}});
    page.on('pageerror',e=>problems.push(`${name}: ${e.message}`));
    page.on('console',m=>{if(m.type()==='error')problems.push(`${name}: ${m.text()}`);});
    page.on('request',r=>{if(!/^(file|data|blob):/.test(r.url()))problems.push(`${name}: 外部请求 ${r.url()}`);});
    await page.addInitScript(t=>localStorage.setItem('vondoc:theme',t),theme);
    await page.goto(url);
    await page.waitForTimeout(400);
    // 整页截图不会滚动，先直接显示入场动效的最终状态。
    if(!action)await page.evaluate(()=>document.querySelectorAll('.vt-diagram').forEach(d=>d.classList.add('is-revealed')));
    await page.waitForTimeout(action?0:1300);
    if(action)await action(page);
    await page.screenshot({path:path.join(outDir,name+'.png'),fullPage:!action});
    await page.close();
  };
  await shot('desktop-light',{action:async page=>{
    // 逐章截图，便于检查细节。
    await page.evaluate(()=>document.querySelectorAll('.vt-diagram').forEach(d=>d.classList.add('is-revealed')));
    await page.waitForTimeout(1300);
    const sections=page.locator('main>section');
    for(let i=0;i<await sections.count();i++)await sections.nth(i).screenshot({path:path.join(outDir,`section-${i+1}.png`)});
  }});
  await shot('desktop-light-full');
  await shot('desktop-dark',{theme:'dark'});
  await shot('mobile',{width:390,height:844});
  const openFirst=selector=>async page=>{const el=page.locator(selector).first();if(!await el.count())return;await el.scrollIntoViewIfNeeded();await page.waitForTimeout(900);await el.click({force:true});await page.waitForTimeout(500);};
  await shot('lightbox-diagram',{action:openFirst('[data-zoom="diagram"]')});
  await shot('lightbox-image',{action:openFirst('[data-zoom="image"]')});
  await browser.close();
  console.log(problems.length?problems.join('\n'):'无脚本错误，无外部请求');
})();
