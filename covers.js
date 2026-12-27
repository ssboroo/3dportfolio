const media=projects.map((_,i)=>({16:'media/Ub-delivery-simulator.jpg',19:'media/Morinuraldaan.jpg'})[i]||'media/view-'+i+'.webp')
const hues=[254,16,192,314,152,222,39,282,166,206,354,210,33,265,20,142,42,245,182,19,217,326,343,161]
const marks=[
 'M-26-34L34 0L-26 34Z','M-38-14H-22L4-36V36L-22 14H-38Z M19-20Q40 0 19 20 M30-32Q61 0 30 32',
 'M-42 0Q0-56 42 0Q0 56-42 0 M14 0A14 14 0 1 1-14 0A14 14 0 1 1 14 0',
 'M-40-25H10V25H-40Z M10-7L40-24V24L10 7','M-40-6V6 M-24-22V22 M-8-38V38 M8-20V20 M24-29V29 M40-8V8',
 'M0-40L36-20V20L0 40L-36 20V-20Z M-36-20L0 0L36-20 M0 0V40',
 'M-34 34V-34H10V34 M10-8H34V34 M-20-17H-6 M-20 0H-6 M-20 17H-6',
 'M-38-28H38V20H0L-24 38V20H-38Z M-17-4H17',
 'M-42 14L-14-24L0-6L15-34L42 14Z M-34 28H34',
 'M-40 0H40 M0-40Q-39 0 0 40Q39 0 0-40 M40 0A40 40 0 1 1-40 0A40 40 0 1 1 40 0',
 'M-28-38H9L28-19V38H-28Z M9-38V-19H28 M-12 0H12 M-12 16H6',
 'M-40-30H40V23H-40Z M-15 37H15 M0 23V37 M-26 0H-12L-4-14L6 10L13 0H26',
 'M-35-8A36 36 0 1 1-28 23 M-38-30V-6H-14 M0-14V15 M-14 0H14',
 'M-38 34V13H-20V34Z M-9 34V-7H9V34Z M20 34V-33H38V34Z',
 'M-36 34V-5L0-36L36-5V34H10V5H-10V34Z',
 'M-25 25Q-52-22 35-35Q37 50-25 25L10-10 M-25 25L-37 37',
 'M-40 15V-24H7V15Z M7-8H27L42 8V15H7 M-12 22A9 9 0 1 1-30 22A9 9 0 1 1-12 22 M34 22A9 9 0 1 1 16 22A9 9 0 1 1 34 22',
 'M-40-9H40V32H-40Z M-40-9L-43-25L36-39L40-23Z M-20-28L-9-15 M7-33L18-20',
 'M-40 20Q0-6 40 20 M-40 34H40 M-4 8Q3-12-6-24Q-22-35-37-16 M-6-24Q14-43 31-19 M-6-24L-24-4 M-6-24L20-6',
 'M-25 35L-12 14L-32 18L-40 6L-17-16L-14-36L0-24Q33-17 35 35Z M-13-4H-10',
 'M-40-17L0 10L40-17 M-40 5L0 32L40 5 M0-40V8',
 'M-35-15H35L39 35H-39Z M-15-9V-22A15 15 0 0 1 15-22V-9',
 'M0-42Q-59 18 0 38Q59 18 0-42 M-14 5Q-14 15-5 18',
 'M-12-37H12V-12H37V12H12V37H-12V12H-37V-12H-12Z'
]
const covers=projects.map(([,title],i)=>{
 const c=document.createElement('canvas')
 c.width=960;c.height=540
 const g=c.getContext('2d'),h=hues[i]
 if(typeof Path2D!=='undefined'){
  const bg=g.createRadialGradient(730,235,10,730,235,820)
  bg.addColorStop(0,'hsl('+h+',83%,52%)')
  bg.addColorStop(.5,'hsl('+h+',74%,23%)')
  bg.addColorStop(1,'#080d1a')
  g.fillStyle=bg;g.fillRect(0,0,960,540)
  g.save();g.translate(724,270)
  for(let j=0;j<76;j++){
   const a=j/75
   g.strokeStyle='hsla('+((h+45*a)%360)+',95%,83%,'+(.2+a*.55)+')'
   g.lineWidth=1.8;g.beginPath()
   const angle=Math.PI*a*(1+i%4*.28)+i
   if(i<8){
    g.ellipse(0,0,134+165*a,106+58*a,angle,0,2*Math.PI)
   }else if(i<16){
    const r=105+168*a
    g.save();g.rotate(.22+i*.42+a*.82)
    if(g.roundRect)g.roundRect(-r,-r,2*r,2*r,22+45*a)
    else g.rect(-r,-r,2*r,2*r)
    g.restore()
   }else{
    for(let k=0;k<=160;k++){
     const theta=k*Math.PI/80
     const r=115+171*a+24*Math.sin(theta*(3+i%5)+angle*2)
     g.lineTo(r*Math.cos(theta),r*Math.sin(theta))
    }
   }
   g.stroke()
  }
  g.strokeStyle='#fff';g.lineWidth=6;g.lineCap=g.lineJoin='round'
  g.scale(1.32,1.32);g.stroke(new Path2D(marks[i]));g.restore()
  const shade=g.createLinearGradient(0,0,560,0)
  shade.addColorStop(0,'#040818c0');shade.addColorStop(.76,'#04081866');shade.addColorStop(1,'#04081800')
  g.fillStyle=shade;g.fillRect(0,0,560,540)
  g.fillStyle='#fff';g.font='bold 26px monospace'
  g.fillText(String(i+1).padStart(2,'0')+'   /   '+['AI','SOFTWARE','INTERACTIVE'][Math.floor(i/8)],48,66)
  const words=title.split(' '),lines=words.length>1?[words.slice(0,-1).join(' '),words.at(-1)]:words
  let size=80
  do{g.font='bold '+size+'px Arial, sans-serif';size-=2}
  while(size>48&&lines.some(line=>g.measureText(line).width>448))
  lines.forEach((line,k)=>g.fillText(line,44,472-(lines.length-1-k)*84,452))
 }
 const img=new Image()
 img.onload=()=>{c.dataset.original='yes';loaded(true)}
 img.onerror=()=>loaded(false)
 img.src=media[i]
 return c
})
