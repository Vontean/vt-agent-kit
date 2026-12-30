const {component,escape}=require('./template.cjs');
// 小猫动画是 VT Doc 的固定落款，每份文档都保留；署名与邮箱按需渲染，留空时不输出空标签。
module.exports=config=>{
  const f=config.footer||{};
  const author=String(f.author||'').trim();
  const email=String(f.email||'').trim();
  const date=String(f.date||'').trim();
  const credit='Cat by @loseva';
  const parts=[];
  if(author)parts.push(`<span class="footer-author">${escape(author)}</span>`);
  if(email)parts.push(`<a href="mailto:${escape(email)}">${escape(email)}</a>`);
  if(date)parts.push(`<time datetime="${escape(date)}">${escape(date)}</time>`);
  parts.push(`<span class="footer-credit">${escape(credit)}</span>`);
  return component('footer',{
    contact:parts.join(''),
    decoration:component('footer-animation',{})
  });
};
