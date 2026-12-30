const fs=require('node:fs');
const path=require('node:path');
const {component,escape}=require('./template.cjs');
const {renderBody,renderInline}=require('./markdown.cjs');
const names=['section','subsection','intro','markdown','steps','numbered-list','card','grid','media-row','heading','paragraph','quote','field','icon-stack','stack','panel','callout','checklist','table','divided-list','disclosure','figure','diagram','filter-group','spec-card'];
const registry=Object.fromEntries(names.map(name=>[name,require('./content/'+name+'.cjs')]));
const mime={'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.gif':'image/gif','.webp':'image/webp','.svg':'image/svg+xml'};
const icon=name=>fs.readFileSync(path.join(__dirname,'../node_modules/lucide-static/icons',name+'.svg'),'utf8').replace('<svg ','<svg aria-hidden="true" class="icon" ');

// options.base：文档目录，用于把图片内联；options.diagrams：预渲染好的图表快照。
function renderContent(nodes,options={}){
  let figureCount=0;
  const ctx={
    md:renderBody,inline:renderInline,escape,icon,
    template:(name,values)=>component('content/'+name,values),
    asset(src){
      if(/^(data:|https?:)/.test(src))return src;
      const file=path.resolve(options.base||'.',src);
      const type=mime[path.extname(file).toLowerCase()];
      if(!type)throw Error('不支持的图片格式：'+src);
      return `data:${type};base64,${fs.readFileSync(file).toString('base64')}`;
    },
    diagram(node){
      const html=options.diagrams?.get(node.__key);
      if(!html)throw Error(`图「${node.title||''}」尚未预渲染`);
      return html;
    },
    nextFigureId:()=>'figure-'+(++figureCount),
    render(list){
      const blocks=list.map(node=>{
        const render=registry[node.type];
        if(!render)throw Error(`Unknown content component: ${node.type}`);
        return render(node,ctx);
      });
      return {html:blocks.map(b=>b.html).join(''),markdown:blocks.map(b=>b.markdown).filter(Boolean).join('\n\n')};
    }
  };
  return ctx.render(nodes);
}
module.exports={renderContent};
