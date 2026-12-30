module.exports=(node,ctx)=>{
return {html:ctx.template('markdown',{content:ctx.md(node.source)}),markdown:node.source};
};
