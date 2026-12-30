module.exports=(node,ctx)=>{
  if(!['spacious','compact','stacked'].includes(node.variant))throw Error('Unknown card spacing: '+node.variant);
  const body=ctx.render(node.children);
  return {html:ctx.template('card',{variant:node.variant,content:body.html}),markdown:body.markdown};
};
