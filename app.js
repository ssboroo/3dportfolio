const $=s=>document.querySelector(s), modal=$('dialog'), article=$('article')
let selected=8, paused=matchMedia('(prefers-reduced-motion: reduce)').matches
const category=i=>i===6||i===17?1:Math.floor(i/8)
const group=i=>tr(['Хиймэл оюун','Программ хангамж','Интерактив бүтээл'][category(i)],['AI','Software','Interactive'][category(i)])
let mode='',query='',timer=null
function refreshLanguage(){
 select(selected)
 if(modal.open){
  const scroll=modal.scrollTop
  if(mode==='gallery')gallery()
  else details(selected)
  modal.scrollTop=scroll
 }
}
function stopTour(){clearInterval(timer);timer=null}
$('#tour').onclick=()=>{
 if(timer)stopTour()
 else{
  paused=false
  timer=setInterval(()=>{if(!document.hidden&&!modal.open&&!document.body.classList.contains('flying'))stepProject(1)},6000)
 }
 select(selected)
}
$('#full').hidden=!document.fullscreenEnabled
$('#full').onclick=async()=>{
 try{
  if(document.fullscreenElement)await document.exitFullscreen()
  else await document.documentElement.requestFullscreen()
 }catch{$('#full').hidden=true}
}
document.onfullscreenchange=()=>select(selected)

function select(i){
 selected=(i+24)%24
 const p=projects[selected]
 document.documentElement.style?.setProperty('--hue',hues[selected])
 $('h1').textContent=p[1]
 const mark='<img class="rainy" src="assets/rainy.webp" alt="rainy">'
 $('#headline').innerHTML=tr('Намайг '+mark+' гэдэг.<br>Би <em>хөгжүүлэгч.</em>',"I'm "+mark+".<br>Software <em>developer.</em>")
 $('#left').innerHTML=tr(
  '<em>Монгол хэлний хиймэл оюун,</em> инженерийн программ, интерактив орчин.',
  '<em>Mongolian language AI,</em> engineering software and interactive worlds.')
 $('#right').innerHTML=tr(
  '<em>Доош гүйлгэж</em> бүтээлүүдтэй танилцаарай.',
  '<em>Scroll down</em> to explore the projects.')
 $('p').textContent=p[2+en]
 $('#tag').textContent='SSBOROO   /   '+group(selected).toUpperCase()
 $('#count').textContent=String(selected+1).padStart(2,'0')+' / 24'
 $('#all').textContent=tr('Бүтээлүүд','Projects')
 $('#tour').textContent=timer?tr('■ Зогсоох','■ Stop'):tr('▷ Аялал','▷ Tour')
 $('#tour').ariaPressed=String(!!timer)
 $('#full').ariaLabel=$('#full').title=document.fullscreenElement?tr('Бүтэн дэлгэцээс гарах','Exit fullscreen'):tr('Бүтэн дэлгэц','Fullscreen')
 $('#open').textContent=tr('Дэлгэрэнгүй','Explore')+'  ↗'
 $('#tip').textContent=tr('↓ Доош гүйлгэх','↓ Scroll to explore')
 if(typeof failed!=='undefined'&&failed)$('#tip').textContent=tr(failed+' зураг ачаалагдсангүй','Images unavailable — '+failed)
 $('#pause').textContent=paused?tr('▶ Хөдөлгөх','▶ Play'):tr('Ⅱ Түр зогсоох','Ⅱ Pause')
}

$('#pause').onclick=()=>{stopTour();paused=!paused;select(selected)}
$('#next').onclick=()=>stepProject(1)
$('#prev').onclick=()=>stepProject(-1)
onkeydown=e=>{if(!modal.open && !document.body.classList.contains("loading") && !document.body.classList.contains("flying") && ['ArrowLeft','ArrowRight'].includes(e.key)) stepProject((e.key==='ArrowLeft'?-1:1))}
$('#close').onclick=()=>modal.close()
function tags(i){
 return '<div class="tags">'+projects[i][0].map(t=>'<span>'+t+'</span>').join('')+'</div>'
}
function details(i){
 stopTour();mode='detail' 
 select(i)
 const [,title,mn,english]=projects[selected]
 article.innerHTML='<div id="detail"><small>'+group(selected)+' / '+$('#count').textContent+'</small><h2>'+title+'</h2><p>'+(en?english:mn)+'</p><h3>'+tr('Ашигласан технологи','Technology')+'</h3>'+tags(selected)+'</div>'
 const shots=galleries[selected],poster=covers[selected]
 const viewer=document.createElement('div'),strip=document.createElement('div')
 viewer.className='viewer';strip.className='frames'
 const buttons=[],screen=new Image()
 function showFrame(n){
  if(poster.parentElement===viewer)poster.replaceWith(screen)
  screen.alt=title+' · '+(n+1)+' / '+shots.length
  screen.src=shots[n]
  buttons.forEach((b,k)=>b.ariaPressed=String(n===k))
 }
 screen.onerror=()=>{if(screen.parentElement)screen.replaceWith(poster)}
 viewer.append(screen)
 if(shots.length>1){
  shots.forEach((src,n)=>{
   const b=document.createElement('button'),thumb=new Image()
   b.ariaLabel=tr('Зураг ','Image ')+(n+1)+' / '+shots.length
   thumb.src=src;thumb.alt=''
   b.append(thumb);b.onclick=()=>showFrame(n);buttons.push(b);strip.append(b)
  })
  viewer.append(strip)
 }
 showFrame(0)
 $('#detail').prepend(viewer)
 const nav=document.createElement('nav')
 for(const [label,action] of [['←',()=>details(selected-1)],[tr('Бүх бүтээл','All projects'),gallery],['→',()=>details(selected+1)]]){
  const b=document.createElement('button')
  b.ariaLabel=label==='←'?tr('Өмнөх','Previous'):label==='→'?tr('Дараах','Next'):label
  b.textContent=label;b.onclick=action;nav.append(b)
 }
 article.append(nav)
 modal.scrollTop=0
 if(!modal.open)modal.showModal()
}
$('#open').onclick=()=>details(selected)
function gallery(){
 stopTour();select(selected);mode='gallery'
 article.replaceChildren()
 const input=document.createElement('input'),results=document.createElement('small'),list=document.createElement('div')
 input.id='search';input.type='search';input.value=query
 input.ariaLabel=input.placeholder=tr('Бүтээл, технологи хайх','Search projects or technologies')
 results.id='results';results.ariaLive='polite'
 article.append(input,results,list)
 function render(){
  list.replaceChildren()
  let hits=0
  for(let i=0;i<24;i+=8){
   const h=document.createElement('h3'),grid=document.createElement('section')
   h.textContent=group(i)
   let shown=0
   projects.forEach((p,k)=>{
    if(category(k)!==category(i))return
    const terms=[...p[0],...p.slice(1),group(i),k===19?'khuleg':''].join(' ').toLowerCase()
    if(!terms.includes(query.trim().toLowerCase()))return
    hits++;shown++
    const b=document.createElement('button')
    b.style.setProperty?.("--project",hues[k])
    b.ariaLabel=p[1];b.title=p[0].join(' · ')
    const caption=document.createElement('b')
    caption.textContent=p[1];b.append(caption)
    b.prepend(covers[k]);b.onclick=()=>window.openProject?window.openProject(k):details(k);grid.append(b)
   })
   if(shown)list.append(h,grid)
  }
  results.textContent=hits?tr('Бүтээл','Projects')+' · '+hits+' / 24':tr('Илэрц олдсонгүй','No projects found')
 }
 input.oninput=()=>{query=input.value;render()}
 render()
 modal.scrollTop=0
 if(!modal.open)modal.showModal()
}
$('#all').onclick=()=>{query='';gallery()}
select(8)

function stepProject(d){select(selected+d);globalThis.focusProject?.(selected)}
