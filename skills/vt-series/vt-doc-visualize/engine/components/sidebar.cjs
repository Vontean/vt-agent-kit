const fs=require('node:fs');
const path=require('node:path');
const {component,escape}=require('./template.cjs');
const plain=html=>html.replace(/<[^>]+>/g,'');
function sidebar(content, config) {
  const sections=[...content.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
  // 目录优先使用 navTitle（短名），长章名在侧栏换行过多时使用。
  const navTitles=Object.fromEntries([...content.matchAll(/<section\b[^>]*id="([^"]+)"[^>]*data-nav="([^"]*)"/g)].map(m=>[m[1],m[2]]));
  const outline=sections.map(([,id,body],index)=>{
    const heading=body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/);
    if(!heading)throw Error(`Section ${id} has no heading`);
    const title=navTitles[id]||plain(heading[1]).replace(/^\d+\.\s*/, '');
    const group=config.groups?.[id];
    const subheads=config.hideSubnav?.includes(id)?[]:[...body.matchAll(/<(?:div class="subsection[^"<>]*"|article class="spec-card[^"<>]*") id="([^"]+)">\s*(?:<details[^>]*><summary>|<header class="spec-card-head">)?\s*<h3[^>]*>([\s\S]*?)<\/h3>/g)];
    return (group?`<div class="nav-section-label">${escape(group)}</div>`:'')+`<div class="nav-group"><a href="#${escape(id)}" class="nav-link" data-section="${escape(id)}"><span class="nav-number">${String(index+1).padStart(2,'0')}</span><span>${title}</span></a>`+(subheads.length?'<div class="subnav">'+subheads.map(([,sub,title])=>`<a href="#${escape(sub)}">${plain(title)}</a>`).join('')+'</div>':'')+'</div>';
  }).join('');
  const controls=component('reading-controls',{});
  return component('sidebar',{icon:fs.readFileSync(path.join(__dirname,'../node_modules/lucide-static/icons', (config.icon||'file-text')+'.svg'),'utf8').replace('<svg ', '<svg aria-hidden="true" class="icon" '),brand:config.brand||config.title,brandSubtitle:config.brandSubtitle||'',outline,controls});
}
module.exports=sidebar;
