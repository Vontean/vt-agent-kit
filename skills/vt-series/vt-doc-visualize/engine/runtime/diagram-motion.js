(() => {
// 节点按阅读顺序（自上而下、自左而右）依次淡入；每张图只播放一次。
const diagrams=[...document.querySelectorAll('.vt-diagram')];
// 窄屏上横向滚动的图默认居中，避免居中排布的节点落在可视区外。
const center=()=>diagrams.forEach(d=>{
 const el=d.querySelector('.diagram-scroll');
 if(!el||el.scrollWidth<=el.clientWidth)return;
 // 以节点实际包围盒居中：qv 的画布可能比节点区域更宽。
 const box=el.getBoundingClientRect();
 const rects=[...el.querySelectorAll('.node')].map(n=>n.getBoundingClientRect());
 if(!rects.length)return;
 const mid=(Math.min(...rects.map(r=>r.left))+Math.max(...rects.map(r=>r.right)))/2-box.left+el.scrollLeft;
 el.scrollLeft=mid-el.clientWidth/2;
});
center();addEventListener('resize',center,{passive:true});
const reveal=diagram=>diagram.classList.add('is-revealed');
if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){diagrams.forEach(reveal);return;}
for(const diagram of diagrams){
 const nodes=[...diagram.querySelectorAll('.node')].sort((a,b)=>a.offsetTop-b.offsetTop||a.offsetLeft-b.offsetLeft);
 const step=Math.min(40,Math.round(720/Math.max(nodes.length,1)));
 nodes.forEach((node,i)=>node.style.setProperty('--i',i));
 diagram.style.setProperty('--reveal-step',step+'ms');
 diagram.style.setProperty('--reveal-wires',Math.min(nodes.length*step,720)/2+'ms');
}
const observer=new IntersectionObserver(entries=>{
 for(const entry of entries)if(entry.isIntersecting){reveal(entry.target);observer.unobserve(entry.target);}
},{threshold:.2});
diagrams.forEach(diagram=>observer.observe(diagram));
addEventListener('beforeprint',()=>diagrams.forEach(reveal));
})();
