const toggle=document.getElementById('theme');
let theme='light';
try { theme=localStorage.getItem('yenos-theme')==='dark'?'dark':'light'; } catch(e) {}
function apply(){document.documentElement.dataset.theme=theme;toggle.textContent=theme==='dark'?'☀ Daylight':'☾ Moonlight';toggle.setAttribute('aria-pressed',String(theme==='dark'));}
apply();toggle.addEventListener('click',()=>{theme=theme==='dark'?'light':'dark';apply();try{localStorage.setItem('yenos-theme',theme);}catch(e){}});
