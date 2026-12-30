// Mermaid 图在构建时由 quick-visualize 绘制，再用无头浏览器取最终 DOM 快照。
// 分享出去的单文件不再依赖 CDN 或脚本，只保留 qv 的布局与样式。
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');

const SNAPSHOT_WIDTH=984; // 正文最大宽度 1048px 减去图表衬底左右内边距
const ENGINE_VERSION='diagram-v4';

function qvDir(){
  // 默认使用随技能内置的 quick-visualize 渲染器，保证换机器后画法一致；QV_SKILL_DIR 可指向本地开发版。
  const candidates=[process.env.QV_SKILL_DIR,path.join(__dirname,'../vendor/quick-visualize')].filter(Boolean);
  const found=candidates.find(dir=>fs.existsSync(path.join(dir,'scripts/render.py')));
  if(!found)throw Error('找不到 quick-visualize 渲染器（engine/vendor/quick-visualize/scripts/render.py）。');
  return found;
}

// qv 资源变化时缓存自动失效。
function qvFingerprint(dir){
  const assets=path.join(dir,'assets');
  const hash=crypto.createHash('sha256');
  for(const name of fs.readdirSync(assets).filter(n=>/^(mermaid|chart)/.test(n)).sort())hash.update(name).update(fs.readFileSync(path.join(assets,name)));
  return hash.digest('hex').slice(0,12);
}

function collect(nodes,found=[]){
  for(const node of nodes||[]){
    if(node.type==='diagram')found.push(node);
    if(Array.isArray(node.children))collect(node.children,found);
  }
  return found;
}

function sourceOf(node,base){
  const source=node.file?fs.readFileSync(path.resolve(base,node.file),'utf8'):node.source;
  if(typeof source!=='string'||!source.trim())throw Error('diagram 需要 source 或 file');
  if(/<br\s*\/?>/i.test(source))throw Error(`图「${node.title||''}」的节点含 <br/>：qv 会回退到 Mermaid 原生样式。请改成单行标签。`);
  return source.trim();
}

// 快照只保留静态结构：删除脚本、隐藏的交互层，将所有 qv 交互按钮统一降级为普通容器。
function clean(html,title){
  return html
    .replace(/<script\b[\s\S]*?<\/script>/g,'')
    .replace(/<(h3|nav|div)\b[^>]*\shidden=""[^>]*>\s*<\/\1>/g,'')
    .replace(/<button\b([^>]*)>/g,(_,attrs)=>`<div data-qv-btn${attrs.replace(/\s+type=(?:"[^"]*"|'[^']*'|[^\s>]+)/gi,'')}>`)
    .replace(/<\/button>/g,'</div>')
    .replace(/\bbutton\./g,'.')
    .replace(/>button(?=\s|[{,:])/g,'>[data-qv-btn]')
    .replace(/([}\s,])button(?=\s|[{,:])/g,'$1[data-qv-btn]')
    .replace(/cursor:var\(--cursor-interaction,pointer\)/g,'cursor:inherit')
    .replace(/\s?opacity: 1;/g,'')
    .replace(/ aria-busy="(true|false)"/g,'')
    .replace(/ tabindex="0"/g,'')
    .replace(/^(<div\b[^>]*?)aria-label="[^"]*"/,(_,head)=>`${head}aria-label="${title.replace(/"/g,'&quot;')}"`);
}

async function snapshot(browser,fragment){
  const page=await browser.newPage({viewport:{width:SNAPSHOT_WIDTH+80,height:900}});
  await page.emulateMedia({reducedMotion:'reduce'});
  // 与文档中的映射一致：只影响颜色，字体字号决定 qv 的测量结果。
  await page.setContent(`<!doctype html><meta charset="utf-8"><style>
:root{color-scheme:light;--foreground:#000;--background:#fff;--muted:#737373;--muted-foreground:#737373;--border:#e5e5e5;--popover:#fff;--popover-foreground:#000;--secondary:#fafafa;--secondary-foreground:#000;--viz-series-1:#000;--viz-series-2:light-dark(rgb(243 136 59),rgb(245 154 86));--viz-series-3:light-dark(rgb(93 201 119),rgb(116 213 139));--viz-series-4:light-dark(rgb(235 119 177),rgb(240 143 192));--viz-series-5:light-dark(rgb(155 121 236),rgb(170 145 239));--viz-series-6:light-dark(rgb(58 185 177),rgb(90 203 194))}
body{margin:0;font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif}
.host{width:${SNAPSHOT_WIDTH}px;font-size:14px;line-height:1.5}</style><div class="host">${fragment}</div>`);
  await page.waitForFunction(()=>{const r=document.querySelector('.qv-mermaid');return r&&r.dataset.state&&r.dataset.state!=='loading';},null,{timeout:60000});
  await page.waitForTimeout(600);
  // qv 记录的画布最小宽度可能小于节点实际排布范围；按节点左右留白对称补足，窄屏横向滚动才能到达全部节点。
  await page.evaluate(()=>{
    const scene=document.querySelector('.qv-mermaid .scene');
    const items=[...scene.querySelectorAll('.node,.edge-label,.state-node,.state-symbol,.state-label,.timeline-column,.journey-column,.gantt-row')];
    if(!items.length)return;
    const left=Math.min(...items.map(n=>n.offsetLeft)),right=Math.max(...items.map(n=>n.offsetLeft+n.offsetWidth));
    const need=Math.ceil(right+Math.max(left,0));
    if(need>(parseFloat(scene.style.minWidth)||0))scene.style.minWidth=need+'px';
  });
  const result=await page.evaluate(()=>{const r=document.querySelector('.qv-mermaid');return {state:r.dataset.state,notice:r.querySelector('.qv-notice')?.textContent||'',html:r.outerHTML};});
  await page.close();
  if(result.state!=='enhanced')throw Error(`qv 未能增强绘制（${result.state}）：${result.notice||'请检查 Mermaid 语法'}`);
  return result.html;
}

async function prerenderDiagrams(content,{base,cacheDir}){
  const nodes=collect(content);
  const rendered=new Map();
  if(!nodes.length)return rendered;
  const dir=qvDir(),fingerprint=qvFingerprint(dir);
  fs.mkdirSync(cacheDir,{recursive:true});
  const pending=[];
  for(const node of nodes){
    const source=sourceOf(node,base),title=node.title||'流程图';
    const key=crypto.createHash('sha256').update(JSON.stringify({source,title,fingerprint,width:SNAPSHOT_WIDTH,ENGINE_VERSION})).digest('hex').slice(0,16);
    node.__key=key;node.__source=source;
    const file=path.join(cacheDir,key+'.html');
    if(fs.existsSync(file))rendered.set(key,fs.readFileSync(file,'utf8'));
    else pending.push({node,source,title,key,file});
  }
  if(!pending.length)return rendered;
  let browser;
  try{browser=await require('playwright').chromium.launch();}
  catch(error){throw Error('无法启动 Chromium 预渲染 Mermaid。若在 Claude Code 沙箱中运行，请在沙箱外执行构建。\n'+error.message);}
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'vt-doc-'));
  try{
    for(const item of pending){
      const spec=path.join(tmp,item.key+'.json'),out=path.join(tmp,item.key+'.html');
      // 标题由文档 figcaption 承担，不传给 qv，避免重复。
      fs.writeFileSync(spec,JSON.stringify({source:item.source}));
      const status=JSON.parse(execFileSync('python3',[path.join(dir,'scripts/render.py'),'mermaid',spec,out],{encoding:'utf8'}));
      if(!status.ok)throw Error(`图「${item.title}」：${status.error||JSON.stringify(status)}`);
      const html=clean(await snapshot(browser,fs.readFileSync(out,'utf8')),item.title);
      fs.writeFileSync(item.file,html);
      rendered.set(item.key,html);
      console.log(`diagram rendered: ${item.title}`);
    }
  }finally{await browser.close();fs.rmSync(tmp,{recursive:true,force:true});}
  return rendered;
}

module.exports={prerenderDiagrams,clean};
