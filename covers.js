const websites=new Set([3,4,5,6,7,9,11,13,14,15,17,18,21,22,23])
const media=projects.map((_,i)=>({16:'media/Ub-delivery-simulator.jpg',19:'media/Morinuraldaan.jpg'})[i]||'media/view-'+i+'.webp')
const covers=projects.map(([,title],i)=>{
 const c=document.createElement('canvas')
 c.width=960;c.height=540
 const g=c.getContext('2d'),web=websites.has(i)
 function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function label(text,x,y,size,color){g.fillStyle=color;g.font='bold '+size+'px Arial';g.fillText(text,x,y,640)}
 function paint(img){
  box(0,0,960,540,'#0b192a')
  if(img){
   const scale=Math.min(960/img.naturalWidth,486/img.naturalHeight)
   const w=img.naturalWidth*scale,h=img.naturalHeight*scale
   g.drawImage(img,(960-w)/2,54+(486-h)/2,w,h)
  }else label(title,78,300,46,'#99ecff')
  box(0,0,960,54,web?'#cfdce7':'#18283e')
  if(web){
   for(let k=0;k<3;k++){
    g.fillStyle=['#fc6866','#ffc34a','#29be81'][k]
    g.beginPath();g.arc(28+26*k,27,8,0,Math.PI*2);g.fill()
   }
   box(116,8,740,38,'#f5faff')
   label(title,140,36,24,'#192a40')
   label('+',893,36,30,'#192a40')
  }else{
   for(let k=0;k<4;k++)box(18+14*(k%2),14+14*Math.floor(k/2),12,12,'#58bdff')
   label(title,64,36,24,'white')
   label('−     □     ×',785,36,26,'white')
  }
  g.strokeStyle='#76cefb';g.lineWidth=2;g.strokeRect(0,0,960,540)
 }
 paint()
 const img=new Image()
 img.onload=()=>{
  paint(img);c.dataset.original='yes'
  c.dispatchEvent(new Event('paint'));loaded(true)
 }
 img.onerror=()=>loaded(false)
 img.src=media[i]
 return c
})
