const media=projects.map((_,i)=>({16:'media/Ub-delivery-simulator.jpg',19:'media/Morinuraldaan.jpg'})[i]||'media/view-'+i+'.webp')
const hues=[267,12,184,308,155,224,43,290,165,198,346,213,27,256,18,135,45,248,180,22,225,320,338,162]
const displayFont=document.fonts?.load('700 76px Montserrat').catch(()=>null)
// Normalized source windows keep the product in focus, without stretching screenshots.
const crops={
  7:[.23,.15,.54,.72],8:[.22,.32,.66,.66],13:[.24,.25,.52,.65],
  17:[.10,.50,.57,.48],18:[.14,.10,.74,.83],20:[.26,.14,.48,.76]
}
function paintProject(c,i,title,img){
 const g=c.getContext('2d'),h=hues[i],game=i===16||i===19
 const bg=g.createLinearGradient(0,0,960,540)
 if(!bg)return
 const neon='hsl('+h+',100%,63%)'
 bg.addColorStop(0,'hsl('+h+',94%,9%)')
 bg.addColorStop(.43,'hsl('+h+',97%,24%)')
 bg.addColorStop(.82,'hsl('+((h+22)%360)+',100%,56%)')
 bg.addColorStop(1,neon)
 g.fillStyle=bg;g.fillRect(0,0,960,540)
 g.save()
 g.translate(862,274);g.rotate(-.59)
 for(let j=0;j<9;j++){
  g.beginPath();g.ellipse(0,0,170+26*j,360+18*j,0,0,Math.PI*2)
  g.lineWidth=j%3===0?5:2;g.strokeStyle=j%3===0?neon:'#ffffff50'
  g.shadowColor=neon;g.shadowBlur=13;g.stroke()
 }
 g.restore()
 if(img&&game){
  g.drawImage(img,0,0,960,540)
  const fade=g.createLinearGradient(0,0,0,255)
  fade.addColorStop(0,'#020718ff');fade.addColorStop(.5,'#020718bd');fade.addColorStop(1,'#02071800')
  g.fillStyle=fade;g.fillRect(0,0,960,255)
 }else if(img){
  const [x,y,w,d]=crops[i]||[0,0,1,1]
  const sw=img.width*w,sh=img.height*d
  const width=i===2?696:814,height=width*sh/sw
  g.save()
  g.translate(482,i===2?318:146)
  g.rotate(i===2?-.07:-.026)
  const top=i===2?-height/2:0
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
 g.font='700 72px Montserrat, Arial, sans-serif'
 g.letterSpacing='-2.6px'
 g.shadowBlur=9;g.fillStyle='#fff'
 g.fillText(title,64,94,737)
 g.letterSpacing='0px';g.font='700 36px Montserrat, Arial, sans-serif'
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
 img.onerror=()=>loaded(false)
 img.src=media[i]
 return c
})
