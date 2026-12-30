(() => {
// 轻筛选条：按 tag 过滤内部条目并自动隐藏空分区/空卡片；打印前临时恢复全部显示。
const groups=[...document.querySelectorAll('[data-filter-group]')];
if(!groups.length)return;

function matches(item,expr){
 if(!expr||expr==='all')return true;
 const wanted=expr.split(',').map(s=>s.trim()).filter(Boolean);
 const own=(item.dataset.filterTags||'').split(',').map(s=>s.trim()).filter(Boolean);
 return wanted.some(t=>own.includes(t));
}

function updateGroup(group,expr){
 const items=[...group.querySelectorAll('[data-filter-item]')];
 items.forEach(item=>{item.hidden=!matches(item,expr);});

 group.querySelectorAll('[data-filter-zone]').forEach(zone=>{
  const visible=[...zone.querySelectorAll('[data-filter-item]')].filter(i=>!i.hidden).length;
  zone.hidden=visible===0;
 });

 group.querySelectorAll('.spec-card').forEach(card=>{
  const cardItems=[...card.querySelectorAll('[data-filter-item]')];
  const visible=cardItems.filter(i=>!i.hidden).length;
  card.hidden=cardItems.length>0&&visible===0;
 });

 const visibleCount=items.filter(i=>!i.hidden).length;
 const empty=group.querySelector('[data-filter-empty]');
 if(empty)empty.hidden=visibleCount>0;
}

groups.forEach(group=>{
 const buttons=[...group.querySelectorAll('[data-filter-btn]')];
 const items=[...group.querySelectorAll('[data-filter-item]')];
 buttons.forEach(btn=>{
  const count=items.filter(item=>matches(item,btn.dataset.filterMatch)).length;
  const badge=btn.querySelector('[data-filter-count]');
  if(badge)badge.textContent=String(count);
  btn.addEventListener('click',()=>{
   buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));
   updateGroup(group,btn.dataset.filterMatch);
  });
 });
 const initial=buttons.find(b=>b.getAttribute('aria-pressed')==='true')||buttons[0];
 if(initial)updateGroup(group,initial.dataset.filterMatch);
});

addEventListener('beforeprint',()=>groups.forEach(g=>updateGroup(g,'all')));
addEventListener('afterprint',()=>groups.forEach(g=>{
 const active=g.querySelector('[data-filter-btn][aria-pressed="true"]');
 updateGroup(g,active?active.dataset.filterMatch:'all');
}));
})();
