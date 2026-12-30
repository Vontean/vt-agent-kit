module.exports=(node,ctx)=>({html:ctx.template('paragraph',{className:node.tone==='muted'?'muted-paragraph':'supporting-paragraph',content:ctx.inline(node.text)}),markdown:node.text});
