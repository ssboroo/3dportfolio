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
 $('#open').textContent=tr('Дэлгэрэнгүй','Explore')+'  ↗'
 $('#tip').textContent=tr('Чирэх  /  Гүйлгэх  /  ← →','Drag  /  Scroll  /  ← →')
 $('#pause').textContent=paused?tr('▶ Хөдөлгөх','▶ Play'):tr('Ⅱ Түр зогсоох','Ⅱ Pause')
}
$('#lang').onclick=()=>{en=1-en;document.documentElement.lang=en?'en':'mn';select(selected)}
$('#pause').onclick=()=>{paused=!paused;select(selected)}
$('#next').onclick=()=>select(selected+1)
$('#prev').onclick=()=>select(selected-1)
onkeydown=e=>{if(!modal.open && !document.body.classList.contains("loading") && !document.body.classList.contains("flying") && ['ArrowLeft','ArrowRight'].includes(e.key)) select(selected+(e.key==='ArrowLeft'?-1:1))}
let last=-Infinity
onwheel=e=>{if(!modal.open && !document.body.classList.contains("loading") && !document.body.classList.contains("flying") && performance.now()-last>320 && Math.abs(e.deltaY)>5){last=performance.now();select(selected+Math.sign(e.deltaY))}}
$('#close').onclick=()=>modal.close()
function tags(i){
 return '<div class="tags">'+projects[i][0].map(t=>'<span>'+t+'</span>').join('')+'</div>'
}
function details(i){
 select(i)
 const [,title,mn,english]=projects[selected]
 article.innerHTML='<div id="detail"><small>'+group(selected)+' / '+$('#count').textContent+'</small><h2>'+title+'</h2><p>'+(en?english:mn)+'</p><h3>'+tr('Ашигласан технологи','Technology')+'</h3>'+tags(selected)+'</div>'
 $('#detail').prepend(covers[selected])
 const nav=document.createElement('nav')
 for(const [label,action] of [['←',()=>details(selected-1)],[tr('Бүх бүтээл','All projects'),gallery],['→',()=>details(selected+1)]]){
  const b=document.createElement('button')
  b.textContent=label;b.onclick=action;nav.append(b)
 }
 article.append(nav)
 modal.scrollTop=0
 if(!modal.open)modal.showModal()
}
$('#open').onclick=()=>details(selected)
function gallery(){
 article.replaceChildren()
 for(let i=0;i<24;i+=8){
 const h=document.createElement('h3'),grid=document.createElement('section')
 h.textContent=group(i);article.append(h,grid)
 projects.slice(i,i+8).forEach((p,k)=>{
 const b=document.createElement('button')
 b.innerHTML='<b>'+p[1]+'</b>'+tags(i+k)
 b.prepend(covers[i+k]);b.onclick=()=>details(i+k);grid.append(b)
 })
 }
 modal.scrollTop=0
 if(!modal.open)modal.showModal()
}
$('#all').onclick=gallery
select(8)
