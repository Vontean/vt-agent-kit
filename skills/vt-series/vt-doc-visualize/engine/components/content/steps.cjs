module.exports=(node,ctx)=>{
const items=node.items.map((item,i)=>ctx.template('step',{...item,number:String(i+1).padStart(2,'0'),className:item.future?'step-muted':'step-item',description:item.description?'<p>'+ctx.inline(item.description)+'</p>':''})).join('');
return {html:ctx.template('steps',{label:node.label||'',count:Math.max(1,node.items.length),items}),markdown:node.items.map((s,i)=>`${i+1}. **${s.label} · ${s.title}**${s.description?'：'+s.description:''}`).join('\n')};
};
