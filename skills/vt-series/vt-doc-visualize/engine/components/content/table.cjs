module.exports=(node,ctx)=>{
const variants=['default','three-column','two-column','equal-columns','wide'];
if(!variants.includes(node.variant))throw Error('Unknown table variant: '+node.variant);
return {html:ctx.template('data-table',{content:ctx.md(node.source).replace('class="table-scroll"',`class="table-scroll data-table data-table--${node.variant}"`)}),markdown:node.source};
};
