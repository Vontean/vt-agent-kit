module.exports=(node,ctx)=>{
  const body=ctx.render(node.children);
  return {html:ctx.template('media-row',{...node,content:body.html}),markdown:`![${node.imageAlt}](${node.image})\n\n${body.markdown}`};
};
