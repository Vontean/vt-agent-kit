module.exports=(node,ctx)=>{
const body=ctx.render(node.children);return {html:ctx.template('disclosure',{className:'principles-toggle',heading:ctx.escape(node.title),bodyClass:'toggle-body',content:body.html}),markdown:`<details>\n<summary>${ctx.escape(node.title)}</summary>\n\n${body.markdown}\n\n</details>`};
};
