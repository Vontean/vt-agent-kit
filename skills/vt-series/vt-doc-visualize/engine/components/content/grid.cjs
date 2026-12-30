module.exports=(node,ctx)=>{
  const classes={cards:'card-grid',bento:'info-grid'};
  if(!classes[node.variant])throw Error('Unknown grid layout: '+node.variant);
  const body=ctx.render(node.children);
  return {html:ctx.template('grid',{className:classes[node.variant],content:body.html}),markdown:body.markdown};
};
