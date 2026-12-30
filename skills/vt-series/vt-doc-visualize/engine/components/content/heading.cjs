module.exports=(node,ctx)=>{
  if(![2,3,4,5,6].includes(node.level))throw Error('Invalid heading level');
  const icon=node.icon?ctx.icon(node.icon):'';
  const title=node.layout==='inline'?`<span>${ctx.escape(node.text)}</span>`:ctx.escape(node.text);
  const heading=`<h${node.level}>${icon}${title}</h${node.level}>`;
  const badge=node.badge?`<span class="badge badge-gray">${ctx.escape(node.badge)}</span>`:'';
  return {html:ctx.template('heading',{content:node.layout==='inline'?`<div class="inline-heading">${heading}${badge}</div>`:heading}),markdown:'#'.repeat(node.level)+' '+node.text+(node.badge?'｜'+node.badge:'')};
};
