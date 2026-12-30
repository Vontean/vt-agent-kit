module.exports=(node,ctx)=>{
  const body=ctx.render(node.children);
  return {html:ctx.template('quote',{content:body.html}),markdown:body.markdown.split('\n').map(line=>'> '+line).join('\n')};
};
