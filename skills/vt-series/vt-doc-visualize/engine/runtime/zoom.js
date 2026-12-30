(() => {
// 图片与 Mermaid 图共用一个全屏查看层；同一组图片可左右切换。
const triggers=[...document.querySelectorAll('[data-zoom]')];
if(!triggers.length)return;
const icons=window.documentIcons;
const dialog=document.createElement('dialog');
dialog.className='vt-lightbox';
dialog.setAttribute('aria-label','全屏查看');
dialog.innerHTML=`<div class="lightbox-bar"><span class="lightbox-title"></span><span class="lightbox-count"></span><button type="button" data-close aria-label="关闭">${icons.x}</button></div><button class="lightbox-nav" type="button" data-step="-1" aria-label="上一张">${icons.prev}</button><button class="lightbox-nav" type="button" data-step="1" aria-label="下一张">${icons.next}</button><div class="lightbox-stage"></div>`;
document.body.append(dialog);
const stage=dialog.querySelector('.lightbox-stage'),title=dialog.querySelector('.lightbox-title'),count=dialog.querySelector('.lightbox-count');
const navs=[...dialog.querySelectorAll('.lightbox-nav')];
let group=[],index=0;

function showImage(trigger){
 const source=trigger.querySelector('img');
 const img=document.createElement('img');
 img.src=source.src;img.alt=source.alt;
 // 点击在“适应屏幕”与“原始尺寸”之间切换，便于看清线框细节。
 img.addEventListener('click',event=>{event.stopPropagation();img.classList.toggle('is-actual');});
 stage.replaceChildren(img);
}
function showDiagram(trigger){
 const original=trigger.closest('.vt-diagram').querySelector('.qv-mermaid');
 const scene=original.querySelector('.scene');
 const width=scene.scrollWidth,height=scene.offsetHeight;
 const clone=original.cloneNode(true);
 // 保留根元素 ID：qv 的样式按 ID 限定作用域，克隆后需继续匹配。
 clone.style.width=width+'px';
 const frame=document.createElement('div');
 frame.className='lightbox-diagram';
 frame.append(clone);
 stage.replaceChildren(frame);
 // 默认适应屏幕（小图最多放大 1.6 倍）；点击切换到原始尺寸并滚动查看。
 const fit=Math.min(1.6,stage.clientWidth/width,stage.clientHeight/height);
 const apply=scale=>{clone.style.transform=`scale(${scale})`;frame.style.width=width*scale+'px';frame.style.height=height*scale+'px';};
 apply(fit);
 if(fit<1)frame.addEventListener('click',event=>{event.stopPropagation();apply(frame.classList.toggle('is-actual')?1:fit);});
 else frame.style.cursor='default';
}
function show(i){
 index=(i+group.length)%group.length;
 const trigger=group[index];
 title.textContent=trigger.dataset.label||'';
 count.textContent=group.length>1?`${index+1} / ${group.length}`:'';
 navs.forEach(nav=>nav.hidden=group.length<2);
 if(trigger.dataset.zoom==='diagram')showDiagram(trigger);else showImage(trigger);
}
function open(trigger){
 group=trigger.dataset.group?triggers.filter(t=>t.dataset.group===trigger.dataset.group&&!t.closest('[hidden]')):[trigger];
 document.documentElement.classList.add('lightbox-open');
 dialog.showModal();
 show(group.indexOf(trigger));
}
function close(){dialog.close();}
dialog.addEventListener('close',()=>{document.documentElement.classList.remove('lightbox-open');stage.replaceChildren();});
dialog.addEventListener('click',event=>{
 const step=event.target.closest('[data-step]');
 if(step){show(index+Number(step.dataset.step));return;}
 if(event.target.closest('[data-close]')||event.target===stage||event.target===dialog)close();
});
dialog.addEventListener('keydown',event=>{
 if(group.length<2)return;
 if(event.key==='ArrowRight')show(index+1);
 if(event.key==='ArrowLeft')show(index-1);
});
triggers.forEach(trigger=>trigger.addEventListener('click',()=>open(trigger)));
document.querySelectorAll('[data-zoom-target]').forEach(target=>target.addEventListener('click',()=>open(target.parentElement.querySelector('[data-zoom]'))));
})();
