#!/usr/bin/env node
// VT Doc：把 document.json + content.json 构建成一个可直接分享的单文件 HTML。
// 用法：node build.cjs <document.json> [--out 输出文件]
const fs=require('node:fs');
const path=require('node:path');
const zlib=require('node:zlib');
const {execFileSync}=require('node:child_process');
const {template,component}=require('./components/template.cjs');
const sidebar=require('./components/sidebar.cjs');
const header=require('./components/header.cjs');
const footer=require('./components/footer.cjs');
const {renderDocument}=require('./components/markdown.cjs');
const {renderContent}=require('./components/content.cjs');
const {prerenderDiagrams}=require('./lib/diagrams.cjs');

const engine=__dirname;
const read=file=>fs.readFileSync(path.join(engine,file),'utf8');
const icon=name=>fs.readFileSync(path.join(engine,'node_modules/lucide-static/icons',name+'.svg'),'utf8').replace('<svg ','<svg aria-hidden="true" class="icon" ');
// 内联到 <script> 中的 JSON 不能出现 </script> 或行分隔符。
const lineSep=new RegExp('['+String.fromCharCode(0x2028,0x2029)+']','g');
const safeJson=value=>JSON.stringify(value).replace(/</g,'\\u003c').replace(lineSep,c=>'\\u'+c.charCodeAt(0).toString(16));

function compileCss(){
  const out=path.join(require('node:os').tmpdir(),`vt-doc-${process.pid}.css`);
  execFileSync(path.join(engine,'node_modules/.bin/tailwindcss'),['-i',path.join(engine,'styles.css'),'-o',out,'--minify'],{stdio:['ignore','ignore','inherit']});
  const css=fs.readFileSync(out,'utf8');fs.rmSync(out);
  return css;
}

function footerAnimation(){
  const bytes=fs.readFileSync(path.join(engine,'assets/footer-trace.bin.gz'));
  const raw=zlib.gunzipSync(bytes);
  return {first:raw.subarray(12,12+raw.readUInt32LE(8)).toString('base64'),frames:bytes.toString('base64')};
}

function loadProfile(){
  const override=process.env.VT_DOC_PROFILE;
  if(override==='none')return {};
  const file=override||path.resolve(engine,'..','profile.json');
  if(!fs.existsSync(file))return {};
  try{
    const data=JSON.parse(fs.readFileSync(file,'utf8'));
    return data&&typeof data==='object'?data:{};
  }catch(error){
    throw Error(`profile.json 解析失败（${file}）：${error.message}`);
  }
}

function resolveFooter(config){
  const f=config.footer||{};
  const profile=('author' in f&&'email' in f)?{}:loadProfile();
  return {
    ...f,
    author:'author' in f?f.author:(profile.author||''),
    email:'email' in f?f.email:(profile.email||'')
  };
}

async function build(configFile,outFile){
  const config=JSON.parse(fs.readFileSync(configFile,'utf8'));
  const base=path.dirname(configFile);
  for(const key of ['id','title'])if(!config[key])throw Error(`document.json 缺少 ${key}`);
  let content,markdown;
  if(config.content){
    const nodes=JSON.parse(fs.readFileSync(path.resolve(base,config.content),'utf8'));
    const diagrams=await prerenderDiagrams(nodes,{base,cacheDir:path.join(base,'.cache/diagrams')});
    const result=renderContent(nodes,{base,diagrams});
    content=result.html;
    markdown='# '+config.title+(config.subtitle?' '+config.subtitle:'')+'\n\n'+(config.metadata||[]).map(item=>'**'+item.label+'** '+item.value).join('  \n')+'\n\n'+result.markdown+'\n';
  }else if(config.markdown){
    markdown=fs.readFileSync(path.resolve(base,config.markdown),'utf8');
    content=renderDocument(markdown);
  }else throw Error('document.json 需要 content 或 markdown');

  const output=path.resolve(base,outFile||config.output||config.id+'.html');
  const motion=footerAnimation();
  const runtime=['sidebar','reading-controls','checklist','filter','zoom','diagram-motion','footer-motion'].map(name=>read(`runtime/${name}.js`)).join('\n');
  const html=template(path.join(engine,'components/document.template.html'),{
    pageTitle:config.pageTitle||config.title,
    headScript:read('runtime/theme-init.js'),
    css:compileCss(),
    sidebar:sidebar(content,config),
    menuIcon:icon('menu'),
    header:header(config),content,footer:footer({...config,footer:resolveFooter(config)}),
    config:safeJson({id:config.id,markdown,markdownName:path.basename(output).replace(/\.html$/,'.md')}),
    footerFirst:motion.first,footerFrames:motion.frames,
    bodyScript:`window.documentConfig=JSON.parse(document.getElementById('document-config').textContent);\nwindow.documentIcons=${safeJson({x:icon('x'),prev:icon('chevron-left'),next:icon('chevron-right')})};\n${runtime}`
  });
  if(/<script\b[^>]*\bsrc=|<link\b[^>]*stylesheet/i.test(html))throw Error('输出仍引用外部脚本或样式');
  fs.mkdirSync(path.dirname(output),{recursive:true});
  fs.writeFileSync(output,html);
  console.log(`${path.relative(process.cwd(),output)} (${(fs.statSync(output).size/1024).toFixed(0)} KB)`);
  return output;
}

if(require.main===module){
  const args=process.argv.slice(2);
  const outIndex=args.indexOf('--out');
  const out=outIndex>=0?args.splice(outIndex,2)[1]:undefined;
  if(args.length!==1){console.error('用法：node build.cjs <document.json> [--out 输出文件]');process.exit(1);}
  build(path.resolve(args[0]),out).catch(error=>{console.error(error.message);process.exit(1);});
}
module.exports={build,resolveFooter};
