module.exports=(node,ctx)=>{
const body=ctx.render(node.children);
const heading='<h3>'+ctx.escape(node.title)+'</h3>';
const content=node.collapsed?ctx.template('disclosure',{className:'principles-toggle',heading,bodyClass:'toggle-body',content:body.html}):heading+body.html;
return {html:ctx.template('subsection',{...node,content}),markdown:'### '+node.title+'\n\n'+body.markdown};
};
