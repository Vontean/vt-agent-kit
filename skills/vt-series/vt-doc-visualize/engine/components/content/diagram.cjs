// Mermaid 图：构建期快照内联，首次进入视口时播放一次入场动效，可全屏查看。
module.exports=(node,ctx)=>{
  const title=node.title||'流程图';
  const caption=`<figcaption><strong>${ctx.escape(title)}</strong>${node.caption?`<span>${ctx.inline(node.caption)}</span>`:''}</figcaption>`;
  const source=node.__source||node.source||'';
  return {
    html:ctx.template('diagram',{title,snapshot:ctx.diagram(node),zoomIcon:ctx.icon('maximize-2'),caption}),
    markdown:`**${title}**\n\n\`\`\`mermaid\n${source.trim()}\n\`\`\`${node.caption?'\n\n'+node.caption:''}`
  };
};
