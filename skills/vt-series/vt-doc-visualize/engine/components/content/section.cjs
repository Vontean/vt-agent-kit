module.exports=(node,ctx)=>{
const body=ctx.render(node.children);
const heading='<h2>'+ctx.escape(node.title)+'</h2>';
const content=node.collapsed?ctx.template('disclosure',{className:'archive-toggle',heading,bodyClass:'archive-body',content:body.html}):'<div class="full-section-heading">'+heading+'</div>'+body.html;
return {html:ctx.template('section',{...node,nav:node.navTitle||'',className:node.collapsed?'section-collapsible':'',content}),markdown:'## '+node.title+'\n\n'+body.markdown};
};
