// 轻筛选容器：仅输出极简分段 Tabs，在本地按 tag 过滤内部卡片或条目，打印时恢复全量显示。
module.exports=(node,ctx)=>{
  const filters=Array.isArray(node.filters)?node.filters:[];
  if(!filters.length)throw Error('filter-group 需要 filters');
  const buttons=filters.map((f,i)=>{
    if(!f.label)throw Error('filter-group 筛选项需要 label');
    const match=Array.isArray(f.tags)&&f.tags.length?f.tags.join(','):'all';
    const pressed=i===0?'true':'false';
    return `<button class="filter-pill" type="button" data-filter-btn data-filter-match="${ctx.escape(match)}" aria-pressed="${pressed}"><span>${ctx.escape(f.label)}</span><span class="filter-count" data-filter-count></span></button>`;
  }).join('');
  const label=node.label||'筛选条目';
  const body=ctx.render(node.children||[]);
  return {
    html:ctx.template('filter-group',{label:ctx.escape(label),buttons,content:body.html}),
    markdown:body.markdown
  };
};
