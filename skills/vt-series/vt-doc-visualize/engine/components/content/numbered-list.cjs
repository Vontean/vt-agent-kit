module.exports=(node,ctx)=>{
return {html:ctx.template('numbered-list',{content:ctx.md(node.source).replace('<ol>','<ol class="numbered-list">')}),markdown:node.source};
};
