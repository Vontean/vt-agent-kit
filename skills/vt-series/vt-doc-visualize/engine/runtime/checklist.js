(() => {
// 每个事项独立保存，文案或顺序调整不影响勾选状态。
document.querySelectorAll('[data-decision]').forEach(input=>{
 const config=window.documentConfig;
 const key=config.id+':decision:'+input.dataset.decision;
 try{input.checked=localStorage.getItem(key)==='true';}catch{}
 input.addEventListener('change',()=>{
  try{localStorage.setItem(key,String(input.checked));}catch{}
 });
});
})();
