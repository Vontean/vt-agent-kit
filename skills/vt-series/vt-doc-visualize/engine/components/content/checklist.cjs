module.exports=(node,ctx)=>{
return {html:ctx.template('checklist',{items:node.items.map(item=>ctx.template('checklist-item',{id:item.id,body:ctx.inline(item.body)})).join('')}),markdown:node.items.map(item=>'- [ ] '+item.body).join('\n')};
};
