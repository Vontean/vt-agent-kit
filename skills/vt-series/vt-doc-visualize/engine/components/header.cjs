const {component,escape}=require('./template.cjs');
const {renderInline}=require('./markdown.cjs');
// summary 为标题下的一句说明；metadata 的值支持行内 Markdown（链接、强调）。
module.exports=config=>component('header',{
  title:config.title,
  subtitle:config.subtitle?`<span>${escape(config.subtitle)}</span>`:'',
  summary:config.summary?`<p class="document-summary">${renderInline(config.summary)}</p>`:'',
  metadata:config.metadata?.length?'<p>'+config.metadata.map(item=>`<strong>${escape(item.label)}</strong> ${renderInline(String(item.value))}`).join('<br>\n')+'</p>':''
});
