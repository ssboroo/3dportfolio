const $=s=>document.querySelector(s), modal=$('dialog'), article=$('article')
let en=0, selected=8, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const tr=(a,b)=>en?b:a, group=i=>['AI','Software','Interactive'][Math.floor(i/8)]
function select(i){
 selected=(i+24)%24
 const p=projects[selected]
 $('h1').textContent=p[1]
 $('p').textContent=p[2+en]
 $('#tag').textContent='SSBOROO   /   '+group(selected).toUpperCase()
 $('#count').textContent=String(selected+1).padStart(2,'0')+' / 24'
 $('#all').textContent=tr('Бүтээлүүд','Projects')
 $('#lang').textContent=tr('EN','MN')
 $('#contact').textContent=tr('Холбоо ↗','Contact ↗')
 $('#open').textContent=tr('Дэлгэрэнгүй','Explore')+'  ↗'
 $('#tip').textContent=tr('Чирэх  /  Гүйлгэх  /  ← →','Drag  /  Scroll  /  ← →')
 $('#pause').textContent=paused?tr('▶ Хөдөлгөх','▶ Play'):tr('Ⅱ Түр зогсоох','Ⅱ Pause')
}
$('#lang').onclick=()=>{en=1-en;document.documentElement.lang=en?'en':'mn';select(selected)}
$('#pause').onclick=()=>{paused=!paused;select(selected)}
$('#next').onclick=()=>select(selected+1)
$('#prev').onclick=()=>select(selected-1)
onkeydown=e=>{if(!modal.open && ['ArrowLeft','ArrowRight'].includes(e.key)) select(selected+(e.key==='ArrowLeft'?-1:1))}
let last=-Infinity
onwheel=e=>{if(!modal.open && performance.now()-last>320 && Math.abs(e.deltaY)>5){last=performance.now();select(selected+Math.sign(e.deltaY))}}
$('#close').onclick=()=>modal.close()
function details(i){
 select(i)
 const [repo,title]=projects[i]
 article.innerHTML='<div id="detail"><small>'+group(i)+'</small><h2>'+title+'</h2><p>'+projects[i][2+en]+'</p><a href="https://github.com/ssboroo/'+repo+'" target="_blank" rel="noopener">GitHub ↗</a></div>'
 const info=document.createElement('p')
 info.textContent=covers[i].dataset.original?tr('Төслийн зураг эсвэл лого','Project image or logo'):tr('Загварчилсан дүрслэл','Concept preview')
 const d=$('#detail')
 d.prepend(covers[i],info)
 modal.scrollTop=0
 modal.showModal()
}
$('#open').onclick=()=>details(selected)
$('#all').onclick=()=>{
 article.replaceChildren()
 for(let i=0;i<24;i+=8){
 const h=document.createElement('h3'),grid=document.createElement('section')
 h.textContent=group(i);article.append(h,grid)
 projects.slice(i,i+8).forEach((p,k)=>{
 const b=document.createElement('button')
 b.textContent=p[1];b.prepend(covers[i+k]);b.onclick=()=>details(i+k);grid.append(b)
 })
 }
 modal.showModal()
}
select(8)
