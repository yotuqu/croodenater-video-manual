const q=document.querySelector('#ref-query'),rows=[...document.querySelectorAll('.reference-table tbody tr')],empty=document.querySelector('#no-ref-results');
const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96));
if(q){q.addEventListener('input',()=>{const words=normalize(q.value).trim().split(/\s+/).filter(Boolean);let found=0;for(const row of rows){const yes=words.every(w=>normalize(row.textContent).includes(w));row.hidden=!yes;if(yes)++found}if(empty)empty.hidden=found>0})}
