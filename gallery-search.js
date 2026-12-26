const q=document.querySelector('#ref-query'),rows=[...document.querySelectorAll('.effect-entry')],empty=document.querySelector('#no-ref-results');
const norm=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
q?.addEventListener('input',()=>{const words=norm(q.value).trim().split(/\s+/).filter(Boolean);let found=0;for(const row of rows){const yes=words.every(w=>norm(row.textContent).includes(w));row.hidden=!yes;if(yes)found++}if(empty)empty.hidden=found>0});
function target(){const row=document.getElementById(location.hash.slice(1));if(row?.classList.contains('effect-entry')){row.open=true;requestAnimationFrame(()=>row.scrollIntoView({block:'start'}))}}
addEventListener('hashchange',target);target();
