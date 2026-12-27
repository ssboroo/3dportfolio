const screens=projects.map((_,i)=>({16:'media/Ub-delivery-simulator.jpg',19:'media/Morinuraldaan.jpg'})[i]||'media/view-'+i+'.webp'+([6,17].includes(i)?'?v=products12':''))
// The first frame is the cover. Keep original UI shots available in the detail view.
const showcases={
 0:['editor','flight'],2:['lens'],3:['studio'],8:['mine-start'],10:['pdf'],
 14:['interior','tower'],16:['delivery'],18:['city','island'],19:['race','valley'],
 20:['dive'],21:['glass'],22:['beauty']
}
const galleries=screens.map((screen,i)=>{
 const extras=(showcases[i]||[]).map(name=>'media/showcase/'+name+'.webp')
 return i===18?extras:i===21?[screen,...extras]:[...extras,screen]
})
const media=galleries.map(set=>set[0])
const hues=[267,12,184,308,155,224,43,290,165,198,346,213,27,256,18,135,45,248,180,22,225,320,338,162]
const displayFont=document.fonts?.load('700 64px Exo2').catch(()=>null)
// Normalized source windows keep the product in focus, without stretching screenshots.
const crops={
 0:[.17,.05,.76,.82],1:[.18,.14,.68,.77],2:[.173,.455,.65,.52],
 4:[.18,.125,.77,.78],5:[.10,0,.77,.75],6:[0,0,1,1],
 7:[.16,.19,.83,.76],9:[.028,.05,.91,.9],10:[.04,.13,.92,.84],
 11:[.168,.14,.65,.72],12:[.16,.035,.82,.75],13:[.295,.255,.41,.50],
 15:[.065,.075,.83,.78],17:[.03,.145,.94,.43],18:[.10,0,.79,.78],
 20:[.17,.16,.655,.74],21:[.04,.075,.93,.84],23:[.20,.05,.76,.86]
}
const panoramic=new Set([3,8,14,16,18,19,22])
function paintProject(c,i,title,img){
 const g=c.getContext('2d'),h=hues[i],wide=panoramic.has(i)
 if(i===8&&img){g.drawImage(img,0,0,960,540);return}
 const bg=g.createLinearGradient(0,0,960,540)
 if(!bg)return
 const neon='hsl('+h+',100%,63%)'
 bg.addColorStop(0,'hsl('+h+',94%,9%)')
 bg.addColorStop(.43,'hsl('+h+',97%,24%)')
 bg.addColorStop(.82,'hsl('+((h+22)%360)+',100%,56%)')
 bg.addColorStop(1,neon)
 g.fillStyle=bg;g.fillRect(0,0,960,540)
 g.save()
 if(!wide){
 g.translate(862,274);g.rotate(-.59)
 for(let j=0;j<9;j++){
  g.beginPath();g.ellipse(0,0,170+26*j,360+18*j,0,0,Math.PI*2)
  g.lineWidth=j%3===0?5:2;g.strokeStyle=j%3===0?neon:'#ffffff50'
  g.shadowColor=neon;g.shadowBlur=13;g.stroke()
 }
 }
 g.restore()
 const [x,y,w,d]=crops[i]||[0,0,1,1]
 if(img&&wide){
  const sw=img.width*w,sh=img.height*d
  const scale=Math.max(960/sw,540/sh)
  const sx=img.width*x+(sw-960/scale)/2
  const sy=img.height*y+(sh-540/scale)/2
  g.drawImage(img,sx,sy,960/scale,540/scale,0,0,960,540)
  const fade=g.createLinearGradient(0,0,0,255)
  fade.addColorStop(0,'#020718ff');fade.addColorStop(.5,'#020718bd');fade.addColorStop(1,'#02071800')
  g.fillStyle=fade;g.fillRect(0,0,960,255)
 }else if(img){
  const sw=img.width*w,sh=img.height*d
  const width=Math.min(850,Math.max(620,455*sw/sh)),height=width*sh/sw
  g.save()
  g.translate(480,134)
  const top=Math.max(0,(390-height)/2)
  g.beginPath()
  if(g.roundRect)g.roundRect(-width/2,top,width,height,18)
  else g.rect(-width/2,top,width,height)
  g.shadowColor=neon;g.shadowBlur=24;g.shadowOffsetY=0
  g.fillStyle='#101628';g.fill();g.shadowColor='transparent'
  g.lineWidth=8;g.strokeStyle=neon;g.stroke()
  g.clip()
  g.drawImage(img,img.width*x,img.height*y,sw,sh,-width/2,top,width,height)
  g.restore()
 }
 g.save()
 const band=g.createLinearGradient(0,0,0,145)
 band.addColorStop(0,'#030511e0');band.addColorStop(1,'#03051100')
 g.fillStyle=band;g.fillRect(0,0,960,145)
 g.shadowBlur=14;g.shadowColor=neon;g.fillStyle=neon
 g.fillRect(36,39,8,58)
 g.font='700 64px Exo2, Arial, sans-serif'
 g.letterSpacing='-1.2px'
 g.shadowBlur=9;g.fillStyle='#fff'
 g.fillText(title,64,90,737)
 g.letterSpacing='0px';g.font='700 34px Exo2, Arial, sans-serif'
 g.fillStyle=neon;g.fillText(String(i+1).padStart(2,'0'),855,80)
 g.restore()
}
const covers=projects.map(([,title],i)=>{
 const c=document.createElement('canvas')
 c.width=960;c.height=540
 paintProject(c,i,title)
 const img=new Image()
 img.onload=async()=>{
  await displayFont
  paintProject(c,i,title,img)
  c.dataset.original='yes'
  c.dispatchEvent(new Event('paint'))
  loaded(true)
 }
 img.onerror=()=>{
  if(media[i]!==screens[i]&&!img.dataset.retry){img.dataset.retry='1';img.src=screens[i]}
  else loaded(false)
 }
 img.src=media[i]
 return c
})
