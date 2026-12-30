document.documentElement.classList.add('js');
try { document.documentElement.dataset.theme=localStorage.getItem('vondoc:theme')||'light'; } catch {}
