const render=new (require('markdown-it'))({html:true});
const katex=require('katex');
render.inline.ruler.before('escape','math_inline',(state,silent)=>{
  const start=state.pos;
  if(state.src[start]!=='$') return false;
  const end=state.src.indexOf('$',start+1);
  if(end<0) return false;
  if(!silent){const token=state.push('math_inline','math',0);token.content=state.src.slice(start+1,end);}
  state.pos=end+1; return true;
});
render.renderer.rules.math_inline=(tokens,i)=>'<span class="inline-formula">'+katex.renderToString(tokens[i].content,{output:'mathml',displayMode:true,throwOnError:true})+'</span>';
function renderBody(source){
  return render.render(source)
    .replace(/<table>/g,'<div class="table-scroll"><table>').replace(/<\/table>/g,'</table></div>')
    .replace(/<blockquote>/g,'<blockquote class="callout" role="note">');
}

// 使用解析后的标题 token 分章，代码块中的 # 不参与目录生成。
function renderDocument(source) {
  const tokens=render.parse(source, {});
  let chapter=0, subsection=0, inSection=false, inSubsection=false;
  const output=[];
  for(let i=0;i<tokens.length;i++) {
    const token=tokens[i];
    if(token.type==='heading_open' && token.tag==='h1' && chapter===0) {i+=2;continue;}
    if(token.type==='heading_open' && token.tag==='h2') {
      if(inSubsection)output.push('</div>');
      if(inSection)output.push('</section>');
      chapter++;subsection=0;inSection=true;inSubsection=false;
      output.push(`<section id="section-${chapter}" data-number="${chapter}"><div class="full-section-heading">`);
      output.push(render.renderer.render(tokens.slice(i,i+3),render.options,{}),'</div>');i+=2;
    } else if(token.type==='heading_open' && token.tag==='h3' && inSection) {
      if(inSubsection)output.push('</div>');
      inSubsection=true;subsection++;
      output.push(`<div class="subsection" id="sub-${chapter}-${subsection}">`);
      output.push(render.renderer.render(tokens.slice(i,i+3),render.options,{}));i+=2;
    } else output.push(render.renderer.render([token],render.options,{}));
  }
  if(inSubsection)output.push('</div>');
  if(inSection)output.push('</section>');
  return output.join('').replace(/<table>/g,'<div class="table-scroll"><table>').replace(/<\/table>/g,'</table></div>').replace(/<blockquote>/g,'<blockquote class="callout" role="note">');
}
module.exports={renderBody,renderDocument,renderInline:source=>render.renderInline(source)};
