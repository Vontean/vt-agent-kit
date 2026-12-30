module.exports=(node,ctx)=>{const body=ctx.render(node.children);return {html:ctx.template('panel',{content:body.html}),markdown:body.markdown};};
