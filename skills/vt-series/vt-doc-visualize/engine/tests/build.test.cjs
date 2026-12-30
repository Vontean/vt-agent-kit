const test=require('node:test');
const assert=require('node:assert');
const fs=require('node:fs');
const os=require('node:os');
const path=require('node:path');
const {build}=require('../build.cjs');
const {clean}=require('../lib/diagrams.cjs');

test('输出单个自包含 HTML', async()=>{
  const out=path.join(fs.mkdtempSync(path.join(os.tmpdir(),'vt-doc-test-')),'fixture.html');
  await build(path.join(__dirname,'fixture/document.json'),out);
  const html=fs.readFileSync(out,'utf8');
  assert.doesNotMatch(html,/<script\b[^>]*\bsrc=|<link\b[^>]*stylesheet|https?:\/\/cdn/i,'不得引用外部资源');
  assert.match(html,/<style>[\s\S]*--color-bg/,'样式与 token 内联');
  assert.match(html,/src="data:image\/png;base64,/,'图片内联');
  assert.match(html,/id="footer-frames">[A-Za-z0-9+/=]{1000,}/,'小猫动画数据内联');
  assert.match(html,/class="vt-figure vt-figure--row"/,'横排图片组');
  assert.equal((html.match(/data-group="figure-2"/g)||[]).length,2,'同组图片可切换');
  const config=JSON.parse(html.match(/id="document-config">([\s\S]*?)<\/script>/)[1]);
  assert.match(config.markdown,/^# 测试文档/,'Markdown 下载内容内联');
  assert.match(html,/\.info-grid:has\(>dl:nth-child\(4\):last-child\)/,'Bento 4 项自适应两列规则存在');
  assert.match(html,/\.full-document \.info-grid>dl\.featured-field\{[^}]*margin:0/,'Bento 内 featured-field 边距归零');
  assert.doesNotMatch(html,/\.full-document \.info-grid>dl\.featured-field\{[^}]*border:1px solid/,'Bento 内 featured-field 无独立白底描边');
  assert.match(html,/class="vt-filter-bar"/,'轻筛选条已渲染');
  assert.doesNotMatch(html,/class="filter-label"|class="filter-summary"/,'轻筛选条精简为纯 Tabs');
  assert.match(html,/\.inset-stack\{[^}]*gap:var\(--space-3\)/,'紧凑卡片内 inset-stack 间距规则存在');
  assert.match(html,/data-filter-group/,'筛选脚本已内联');
  assert.match(html,/class="spec-card spec-card--with-media" id="sub-2-1"/,'带图 spec-card 已渲染');
  assert.match(html,/class="spec-card" id="sub-2-2"/,'无图 spec-card 不带 media 类名');
  assert.equal((html.match(/class="spec-card-media"/g)||[]).length,1,'无图 spec-card 不渲染空图栏');
  assert.match(html,/href="#sub-1-1"/,'原有 subsection 仍在侧栏二级目录');
  assert.match(html,/href="#sub-2-1"/,'spec-card 标题自动进入侧栏二级目录');
  assert.match(html,/href="#sub-2-2"/,'无图 spec-card 标题同样进入侧栏二级目录');
  assert.match(html,/class="step-list"[\s\S]*class="step-muted"/,'steps 与 future 虚线态已渲染');
  assert.match(html,/--viz-series-3:[^}]+--viz-series-6:/,'qv 多色系变量已内联');
});

test('clean() 彻底清理非 flowchart 图表中的 button 标签', ()=>{
  const stateHtml='<div id="qv-state" class="qv-mermaid qv-state" aria-label="old"><style>#qv-state .state-group>button{color:red}#qv-state .scope-nav button:hover{color:blue}#qv-state button.state-node{opacity: 1;}</style><button type="button" class="state-symbol" tabindex="0"></button><button type="button" class="state-node" style="cursor:var(--cursor-interaction,pointer)">生效中</button><div class="state-group"><button type="button">分组</button></div><button class="timeline-period">Q1</button></div>';
  const cleaned=clean(stateHtml,'通行证生命周期');
  assert.doesNotMatch(cleaned,/<button\b|<\/button>/i,'不得残留任何 button 开闭标签');
  assert.match(cleaned,/data-qv-btn class="state-node"/,'state-node 转为带 data-qv-btn 的 div');
  assert.match(cleaned,/\.state-group>\[data-qv-btn\]/,'保留 .state-group>button 子选择器语义');
  assert.match(cleaned,/\.scope-nav \[data-qv-btn\]:hover/,'保留后代 button 伪类选择器');
  assert.match(cleaned,/\.state-node/,'button.state-node 转为 .state-node');
  assert.match(cleaned,/aria-label="通行证生命周期"/,'根节点 aria-label 更新为图表标题');
});

test('footer 读取 profile.json 兜底且空字段不输出空标签', async()=>{
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'vt-doc-profile-'));
  const profilePath=path.join(dir,'profile.json');
  const contentPath=path.join(dir,'content.json');
  fs.writeFileSync(profilePath,JSON.stringify({author:'Alice Zhang',email:'alice@example.com'}));
  fs.writeFileSync(contentPath,JSON.stringify([
    {type:'section',id:'section-1',number:1,title:'1. 概述',children:[{type:'paragraph',text:'测试段落'}]}
  ]));
  const prev=process.env.VT_DOC_PROFILE;
  process.env.VT_DOC_PROFILE=profilePath;
  try{
    const doc1=path.join(dir,'doc1.json');
    const out1=path.join(dir,'out1.html');
    fs.writeFileSync(doc1,JSON.stringify({id:'doc1',title:'标题',footer:{date:'2026-11-29'},content:'./content.json'}));
    await build(doc1,out1);
    const html1=fs.readFileSync(out1,'utf8');
    const footer1=html1.match(/<footer[\s\S]*?<\/footer>/)[0];
    assert.match(footer1,/<span class="footer-author">Alice Zhang<\/span>/,'未传 author 时读取 profile.json');
    assert.match(footer1,/<a href="mailto:alice@example\.com">alice@example\.com<\/a>/,'未传 email 时读取 profile.json');
    assert.match(footer1,/<time datetime="2026-11-29">2026-11-29<\/time>/);
    assert.match(footer1,/Cat by @loseva/);

    const doc2=path.join(dir,'doc2.json');
    const out2=path.join(dir,'out2.html');
    fs.writeFileSync(doc2,JSON.stringify({id:'doc2',title:'标题',footer:{author:'',email:'',date:'2026-11-29'},content:'./content.json'}));
    await build(doc2,out2);
    const html2=fs.readFileSync(out2,'utf8');
    const footer2=html2.match(/<footer[\s\S]*?<\/footer>/)[0];
    assert.doesNotMatch(html2,/Alice Zhang/,'显式留空时不被 profile.json 覆盖');
    assert.doesNotMatch(footer2,/class="footer-author"|mailto:/,'author 与 email 留空时不输出空标签');
    assert.match(footer2,/<time datetime="2026-11-29">2026-11-29<\/time>/);
    assert.match(footer2,/Cat by @loseva/);

    const doc3=path.join(dir,'doc3.json');
    const out3=path.join(dir,'out3.html');
    fs.writeFileSync(doc3,JSON.stringify({id:'doc3',title:'标题',footer:{author:'Bob',email:'',date:'2026-11-29'},content:'./content.json'}));
    await build(doc3,out3);
    const html3=fs.readFileSync(out3,'utf8');
    const footer3=html3.match(/<footer[\s\S]*?<\/footer>/)[0];
    assert.match(footer3,/<span class="footer-author">Bob<\/span>/,'仅传 author 时正常渲染');
    assert.doesNotMatch(footer3,/mailto:/,'email 留空时不输出 mailto 空标签');
  }finally{
    if(prev===undefined)delete process.env.VT_DOC_PROFILE;
    else process.env.VT_DOC_PROFILE=prev;
  }
});
