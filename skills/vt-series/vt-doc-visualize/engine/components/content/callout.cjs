module.exports=(node,ctx)=>{
return {html:ctx.template('callout',{content:ctx.md(node.source)}),markdown:node.source.split('\n').map(line=>'> '+line).join('\n')};
};
