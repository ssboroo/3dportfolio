const media=projects.map((_,i)=>({16:'media/Ub-delivery-simulator.jpg',19:'media/Morinuraldaan.jpg'})[i]||'media/view-'+i+'.webp')
const hues=[254,16,192,314,152,222,39,282,166,206,354,210,33,265,20,142,42,245,182,19,217,326,343,161]
// Normalized source windows keep the product in focus, without stretching screenshots.
const crops={
  7:[.23,.15,.54,.72],8:[.22,.32,.66,.66],13:[.24,.25,.52,.65],
  17:[.10,.50,.57,.48],18:[.14,.10,.74,.83],20:[.26,.14,.48,.76]
}
function paintProject(c,i,title,img){
 const g=c.getContext('2d'),h=hues[i],game=i===16||i===19
 const bg=g.createLinearGradient(0,0,960,540)
 if(!bg)return
 bg.addColorStop(0,'#080e20')
 bg.addColorStop(.5,'hsl('+h+',75%,26%)')
 bg.addColorStop(1,'hsl('+((h+30)%360)+',90%,66%)')
 g.fillStyle=bg;g.fillRect(0,0,960,540)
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
  g.shadowColor='#000924b0';g.shadowBlur=35;g.shadowOffsetY=12
  g.fillStyle='#101628';g.fill();g.shadowColor='transparent'
  g.lineWidth=7;g.strokeStyle='#ffffff70';g.stroke()
  g.clip()
  g.drawImage(img,img.width*x,img.height*y,sw,sh,-width/2,top,width,height)
  g.restore()
 }
 g.fillStyle='#fff'
 g.font='bold 62px Arial, sans-serif'
 g.fillText(title,43,88,756)
 g.font='bold 32px monospace'
 g.fillText(String(i+1).padStart(2,'0'),865,81)
}
const covers=projects.map(([,title],i)=>{
 const c=document.createElement('canvas')
 c.width=960;c.height=540
 paintProject(c,i,title)
 const img=new Image()
 img.onload=()=>{
  paintProject(c,i,title,img)
  c.dataset.original='yes'
  c.dispatchEvent(new Event('paint'))
  loaded(true)
 }
 img.onerror=()=>loaded(false)
 img.src=media[i]
 return c
})
