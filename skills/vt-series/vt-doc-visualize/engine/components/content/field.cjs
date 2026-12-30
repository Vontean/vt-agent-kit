module.exports=(node,ctx)=>{
  const content=`<dt>${ctx.escape(node.label)}</dt><dd>${ctx.inline(node.body)}</dd>`;
  return {html:ctx.template('field',{className:node.variant==='featured'?'featured-field':'',content:node.variant==='featured'?'<div>'+content+'</div>':content}),markdown:`**${node.label}：** ${node.body}`};
};
