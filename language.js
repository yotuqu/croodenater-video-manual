document.querySelectorAll('select.language').forEach(el=>{
  el.addEventListener('change',()=>{
    const here=el.dataset.language, next=el.value;
    const file=location.pathname.split('/').pop() || 'index.html';
    const root=here==='ja'?'':'../';
    location.href=root+(next==='ja'?'':next+'/')+file+location.search+location.hash;
  });
});
