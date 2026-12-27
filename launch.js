const launch=document.querySelector('#launch'),movie=document.querySelector('#movie')
let count=0,failed=0,done=false,ready=false
function finish(){
 if(done&&ready){
  document.body.classList.remove('loading')
  launch.hidden=true
  movie.pause()
  movie.removeAttribute('src')
  movie.load()
  if(failed)document.querySelector('#tip').textContent=failed+' зураг ачаалагдсангүй'
 }
}
function progress(){
 const clip=done?1:movie.duration?Math.min(1,movie.currentTime/movie.duration):0
 const percent=Math.floor(100*Math.min(count/25,clip))
 document.querySelector('#percent').textContent=percent+'%'
 document.querySelector('progress').value=percent
}
movie.ontimeupdate=progress
function loaded(ok){
 if(!ok)failed++
 count++
 progress()
 ready=count===25
 finish()
}
function skip(){
 done=true
 progress()
 movie.pause()
 document.querySelector('#audio').hidden=true
 document.querySelector('#skip').hidden=true
 finish()
}
movie.onended=movie.onerror=skip
document.querySelector('#skip').onclick=skip
document.querySelector('#audio').onclick=()=>{
 movie.muted=!movie.muted
 document.querySelector('#audio').textContent=movie.muted?'Дуу нээх':'Дуу хаах'
}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)skip()
else movie.play().catch(skip)
setTimeout(()=>{if(!done)skip()},12000)
