// 分层规格卡（spec-card）：沿用 VT Doc 白底卡片、浅灰 inset-panel 与 figure 衬底语言，支持可选左侧配图。
function badgeClass(label){
  if(label==='待定')return 'spec-badge spec-badge--strong';
  if(label==='推断')return 'spec-badge spec-badge--dashed';
  return 'spec-badge spec-badge--subtle';
}

module.exports=(node,ctx)=>{
  if(!node.title)throw Error('spec-card 需要 title');
  const groups=Array.isArray(node.groups)?node.groups:[];
  if(!groups.length)throw Error('spec-card 需要 groups');

  const tag=node.id?'h3':'h4';
  const heading=`<${tag}>${ctx.escape(node.title)}</${tag}>`;
  const idAttr=node.id?` id="${ctx.escape(node.id)}"`:'';
  const meta=node.meta?`<span class="spec-card-meta">${ctx.inline(node.meta)}</span>`:'';

  let media='';
  let mediaClass='';
  let mediaMd='';
  if(node.media){
    if(!node.media.src||!node.media.alt)throw Error('spec-card.media 需要 src 与 alt');
    const src=ctx.asset(node.media.src);
    const label=node.media.caption||node.media.alt;
    const caption=node.media.caption?`<span class="spec-media-caption">${ctx.inline(node.media.caption)}</span>`:'';
    media=`<div class="spec-card-media"><button class="spec-media-btn" type="button" data-zoom="image" data-group="spec-media" data-label="${ctx.escape(label)}" aria-label="全屏查看：${ctx.escape(label)}"><img src="${src}" alt="${ctx.escape(node.media.alt)}"></button>${caption}</div>`;
    mediaClass=' spec-card--with-media';
    mediaMd=`![${node.media.alt}](${node.media.src})`;
  }

  const mdGroups=[];
  const zones=groups.map(group=>{
    const items=Array.isArray(group.items)?group.items:[];
    const tone=group.tone==='soft'?'soft':'default';
    const itemsHtml=items.map(item=>{
      const tags=Array.isArray(item.tags)?item.tags.filter(Boolean).join(','):'';
      const badges=(Array.isArray(item.badges)?item.badges:[]).map(b=>`<span class="${badgeClass(String(b))}">${ctx.escape(String(b))}</span>`).join('');
      const itemMeta=item.meta?`<div class="spec-item-meta">${ctx.inline(item.meta)}</div>`:'';
      const itemBody=item.body?`<div class="spec-item-text">${ctx.inline(item.body)}</div>`:'';
      return `<div class="spec-item" data-filter-item data-filter-tags="${ctx.escape(tags)}"><div class="spec-item-head"><strong class="spec-item-title">${ctx.escape(item.title||'')}</strong>${badges?`<div class="spec-item-badges">${badges}</div>`:''}</div><div class="spec-item-body">${itemMeta}${itemBody}</div></div>`;
    }).join('');

    const mdItems=items.map(item=>{
      const b=(Array.isArray(item.badges)&&item.badges.length)?item.badges.map(x=>`【${x}】`).join(''):'';
      return `- **${item.title||''}** ${b}${item.meta?'（'+item.meta+'）':''}：${item.body||''}`;
    }).join('\n');
    mdGroups.push(`#### ${group.title}\n\n${mdItems}`);

    return `<div class="spec-zone spec-zone--${tone}" data-filter-zone><div class="spec-zone-head">${ctx.escape(group.title||'')}</div><div class="spec-zone-items">${itemsHtml}</div></div>`;
  }).join('');

  const mdParts=[
    `${'#'.repeat(node.id?3:4)} ${node.title}`,
    node.meta||'',
    mediaMd,
    ...mdGroups
  ].filter(Boolean);

  return {
    html:ctx.template('spec-card',{
      mediaClass,
      idAttr,
      heading,
      meta,
      media,
      zones
    }),
    markdown:mdParts.join('\n\n')
  };
};
