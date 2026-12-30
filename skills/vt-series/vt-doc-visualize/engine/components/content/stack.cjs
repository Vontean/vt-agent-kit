module.exports=(node,ctx)=>{const body=ctx.render(node.children);return {html:ctx.template('stack',{content:body.html}),markdown:body.markdown};};
