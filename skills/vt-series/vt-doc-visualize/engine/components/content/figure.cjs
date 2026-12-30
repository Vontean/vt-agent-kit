// 图片组：单张、网格（等宽、自动换行）或横排（按顺序横向滚动，适合逐屏流程）。
module.exports=(node,ctx)=>{
  const images=node.images;
  if(!Array.isArray(images)||!images.length)throw Error('figure 需要 images');
  const layout=node.layout||(images.length===1?'single':'grid');
  if(!['single','grid','row'].includes(layout))throw Error('Unknown figure layout: '+layout);
  const columns=Math.min(Math.max(node.columns||(images.length>=3&&layout==='grid'?3:2),2),4);
  const group=ctx.nextFigureId();
  const numbered=images.length>1&&node.numbered!==false;
  const items=images.map((image,i)=>{
    if(!image.alt)throw Error('figure 图片需要 alt：'+image.src);
    const label=image.caption||image.alt;
    const number=numbered?`<span class="figure-number">${String(i+1).padStart(2,'0')}</span>`:'';
    // 单张图的说明并入整组图注，避免两行说明重复。
    const caption=layout!=='single'&&(image.caption||numbered)?`<span class="figure-item-caption">${number}${image.caption?ctx.inline(image.caption):''}</span>`:'';
    return ctx.template('figure-item',{src:ctx.asset(image.src),alt:image.alt,label,group,caption});
  }).join('');
  const note=[layout==='single'?images[0].caption:'',node.caption].filter(Boolean).join('。');
  const caption=note||node.title?`<figcaption>${node.title?`<strong>${ctx.escape(node.title)}</strong>`:''}${note?`<span>${ctx.inline(note)}</span>`:''}</figcaption>`:'';
  const markdown=[node.title?`**${node.title}**`:'',...images.map((image,i)=>`![${image.alt}](${image.src})${image.caption?`\n${numbered?i+1+'. ':''}${image.caption}`:''}`),node.caption||''].filter(Boolean).join('\n\n');
  return {html:ctx.template('figure',{layout,columns,items,caption}),markdown};
};
