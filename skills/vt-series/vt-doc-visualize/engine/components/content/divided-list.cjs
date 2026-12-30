module.exports=(node,ctx)=>{
const body=ctx.render(node.children);return {html:ctx.template('divided-list',{content:body.html}),markdown:body.markdown};
};
