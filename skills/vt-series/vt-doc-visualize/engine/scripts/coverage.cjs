// 内容覆盖检查：原文中的每个句子是否仍出现在生成的文档里。
// 用法：node scripts/coverage.cjs <原文 .html/.md/.txt> <生成的 .html> [--ignore 文本 ...]
// 只比对文字，不比对样式；改写过的句子会被列出，由人判断是否属于有意调整。
const fs=require('node:fs');

const decode=s=>s.replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&');
function plain(file){
  let s=fs.readFileSync(file,'utf8');
  if(/\.html?$/i.test(file)){
    // 生成页中正文以外的内联数据（配置、动画）不参与比对。
    s=s.replace(/<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>|<svg\b[\s\S]*?<\/svg>/gi,' ')
      .replace(/<br\s*\/?>/gi,' ').replace(/<[^>]+>/g,'\n');
    s=decode(s);
  }else s=s.replace(/[`*_>#|]/g,' ');
  return s;
}
// 去掉空白与常见标点差异，只保留可比对的文字。
const norm=s=>s.toLowerCase().replace(/\p{Extended_Pictographic}|\uFE0F/gu,'').replace(/[\s"'“”‘’「」『』（）()【】\[\]:：,，、;；。.!！?？·•\-—–→←…/\\|*_`~]/g,'');

const args=process.argv.slice(2);
const ignore=[];
for(let i=args.indexOf('--ignore');i>=0;i=args.indexOf('--ignore')){ignore.push(...args.splice(i,2).slice(1));}
const [source,output]=args;
if(!source||!output){console.error('用法：node scripts/coverage.cjs <原文> <生成的 html> [--ignore 文本]');process.exit(1);}
const target=norm(plain(output));
const sentences=[...new Set(plain(source).split(/\n|(?<=[。！？；])/).map(s=>s.trim()).filter(s=>norm(s).length>=6))];
const missing=sentences.filter(s=>!target.includes(norm(s))&&!ignore.some(t=>s.includes(t)));
const rate=((sentences.length-missing.length)/sentences.length*100).toFixed(1);
console.log(`覆盖 ${sentences.length-missing.length}/${sentences.length} 句（${rate}%）`);
if(missing.length){console.log('\n未在输出中找到：');missing.forEach(s=>console.log('- '+s));}
