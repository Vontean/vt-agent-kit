module.exports=(node,ctx)=>{
  const body=ctx.render(node.children);
  return {html:ctx.template('icon-stack',{icon:ctx.icon(node.icon),content:body.html}),markdown:body.markdown};
};
