(async () => {
  const host=document.querySelector('.footer-cat');
  if(!host)return;
  const canvas=host.querySelector('canvas'),ctx=canvas.getContext('2d');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)'),print=matchMedia('print');
  const width=344,height=384,fps=20;
    // 动画数据以 base64 内联在页面中，单文件分享时无需额外资源。
  const readBytes=async id=>Uint8Array.from(atob(document.getElementById(id).textContent.trim()),c=>c.charCodeAt(0));
  // 数据只记录水平线段的长度与色阶；每一帧都通过 Canvas 路径重新绘制。
  function unpack(bytes){
    const groups=Array.from({length:15},()=>new Path2D());
    let at=0,x=0,y=0;
    while(at<bytes.length){
      const code=bytes[at++],shade=code>>4;
      let length=(code&15)+1;
      if(length===16){let extra=0,shift=0,next;do{next=bytes[at++];extra|=(next&127)<<shift;shift+=7;}while(next&128);length+=extra;}
      if(shade!==15)groups[shade].rect(x,y,length,1);
      x+=length;if(x===width){x=0;y++;}
    }
    return groups;
  }
  const first=unpack(await readBytes('footer-first'));
  let frames=null,visible=false,raf=0,last=0,elapsed=0,index=-1,dark=false;
  let cssWidth=0,cssHeight=0;
  const cached=new Map([[0,first]]);
  function draw(force=false){
    if(!cssWidth)return;
    const next=frames&&!print.matches?Math.floor(elapsed*fps)%frames.length:0;
    if(next===index&&!force)return;index=next;
    if(!cached.has(next)){
      // 仅缓存最近的八帧路径，避免将整个循环展开常驻内存。
      if(cached.size>=8)cached.delete(cached.keys().next().value);
      cached.set(next,unpack(frames[next]));
    }
    const paths=cached.get(next);
    ctx.clearRect(0,0,cssWidth,cssHeight);
    const scale=Math.min(cssWidth/width,cssHeight/height);
    ctx.save();ctx.translate(cssWidth-width*scale,0);ctx.scale(scale,scale);
    for(let shade=0;shade<15;shade++){
      const value=shade===14?252:shade*17;
      // 全部色阶统一映射到深色主题的背景与前景之间，保留相对明暗。
      const channel=dark?Math.round(24+(255-value)/255*(241-24)):value;
      ctx.fillStyle=`rgb(${channel},${channel},${channel})`;
      ctx.fill(paths[shade]);
    }
    ctx.restore();
  }
  function tick(now){
    raf=0;
    if(!visible||document.hidden||reduced.matches||print.matches){last=0;return;}
    if(last)elapsed+=Math.min((now-last)/1000,.1);
    last=now;draw();raf=requestAnimationFrame(tick);
  }
  function sync(){cancelAnimationFrame(raf);last=0;draw(true);if(frames&&visible&&!document.hidden&&!reduced.matches&&!print.matches)raf=requestAnimationFrame(tick);}
  function resize(){cssWidth=host.clientWidth;cssHeight=host.clientHeight;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(cssWidth*dpr);canvas.height=Math.round(cssHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);draw(true);}
  function theme(){dark=document.documentElement.dataset.theme==='dark';draw(true);}
  host.addEventListener('click',()=>{elapsed=0;draw(true);});
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(host);
  new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync);print.addEventListener('change',sync);
  theme();resize();
  // 原始视频只用于离线描摹，不随文档加载；静态首帧无需等待解压。
  (async()=>{
    try{
      const stream=new Blob([await readBytes('footer-frames')]).stream().pipeThrough(new DecompressionStream('gzip'));
      const buffer=await new Response(stream).arrayBuffer();
      const data=new DataView(buffer),count=data.getUint16(6,true);let offset=8;
      frames=[];
      for(let i=0;i<count;i++){const length=data.getUint32(offset,true);offset+=4;frames.push(new Uint8Array(buffer,offset,length));offset+=length;}
      sync();
    }catch{ /* 不支持解压的浏览器保留静态描摹首帧。 */ }
  })();
})();
