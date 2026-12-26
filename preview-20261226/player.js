document.querySelectorAll('.poster-play').forEach(button=>{
  const video=button.nextElementSibling;
  button.hidden=false;video.hidden=true;
  video.revealPlayer=()=>{button.hidden=true;video.hidden=false};
  button.addEventListener('click',()=>{video.revealPlayer();video.play().catch(()=>{video.focus()})});
});
