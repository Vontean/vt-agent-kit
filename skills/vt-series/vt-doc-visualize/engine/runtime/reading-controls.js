(() => {
 const config=window.documentConfig;
 const en=document.documentElement.lang==='en';
 const theme=document.getElementById('theme-toggle');
 const download=document.getElementById('download-toggle');
 const options=document.getElementById('download-options');
 function syncTheme(){const dark=document.documentElement.dataset.theme==='dark';theme.setAttribute('aria-pressed',String(dark));theme.title=en?(dark?'Switch to light theme':'Switch to dark theme'):(dark?'切换到浅色主题':'切换到深色主题');theme.setAttribute('aria-label',theme.title);}
 syncTheme();
 let switching=false;
 theme.addEventListener('click',async()=>{
  if(switching)return;
  const root=document.documentElement;
  const value=root.dataset.theme==='dark'?'light':'dark';
  const apply=()=>{root.dataset.theme=value;try{localStorage.setItem('vondoc:theme',value)}catch{}syncTheme();};
  if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){apply();return;}
  const rect=theme.getBoundingClientRect(),x=rect.left+rect.width/2,y=rect.top+rect.height/2;
  root.style.setProperty('--theme-x',x+'px');root.style.setProperty('--theme-y',y+'px');
  root.style.setProperty('--theme-end',(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y))+80)+'px');
  switching=true;root.dataset.themeTransition='active';
  try{await document.startViewTransition(apply).finished;}finally{switching=false;delete root.dataset.themeTransition;}
 });
 function closeDownload(){const hadFocus=options.contains(document.activeElement);options.hidden=true;download.setAttribute('aria-expanded','false');if(hadFocus)download.focus();}
 download.addEventListener('click',event=>{options.hidden=!options.hidden;download.setAttribute('aria-expanded',String(!options.hidden));if(!options.hidden&&event.detail===0)options.querySelector('button').focus();});
 document.addEventListener('click',event=>{if(!event.target.closest('.download-control'))closeDownload();});
 document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!options.hidden){event.stopImmediatePropagation();closeDownload();download.focus();}},true);
 // Markdown 正文随页面内联，离线也能下载。
 document.getElementById('markdown-btn').addEventListener('click',()=>{const text=config.markdown;const url=URL.createObjectURL(new Blob([text],{type:'text/markdown;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=config.markdownName;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);closeDownload();});
 document.getElementById('pdf-download').addEventListener('click',()=>{closeDownload();window.print();});
 let printState;
 addEventListener('beforeprint',()=>{printState={theme:document.documentElement.dataset.theme,details:[...document.querySelectorAll('details')].map(el=>[el,el.open])};document.documentElement.dataset.theme='light';printState.details.forEach(([el])=>el.open=true);closeDownload();});
 addEventListener('afterprint',()=>{if(printState){document.documentElement.dataset.theme=printState.theme;printState.details.forEach(([el,open])=>el.open=open);printState=null;syncTheme();}});
})();
