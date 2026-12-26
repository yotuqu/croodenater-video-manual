const movie=document.querySelector('.player video');
const chapters=[...document.querySelectorAll('.steps button[data-time]')];
function highlight(t){let current=-1;chapters.forEach((b,i)=>{if(t>=Number(b.dataset.time)-.08)current=i});chapters.forEach((b,i)=>{if(i===current)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')})}
chapters.forEach(b=>b.addEventListener('click',()=>{movie.revealPlayer?.();movie.pause();const seek=()=>{movie.currentTime=Number(b.dataset.time);highlight(movie.currentTime)};if(movie.readyState)seek();else{movie.addEventListener('loadedmetadata',seek,{once:true});movie.load()}}));
movie.addEventListener('timeupdate',()=>highlight(movie.currentTime));
movie.addEventListener('seeking',()=>highlight(movie.currentTime));

if(matchMedia("(max-width: 850px)").matches){document.querySelector("#timeline-stills").open=false;}
