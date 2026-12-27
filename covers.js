const media=projects.map((_,i)=>({16:'media/Ub-delivery-simulator.jpg',19:'media/Morinuraldaan.jpg'})[i]||'media/view-'+i+'.webp')
const hues=[254,16,192,314,152,222,39,282,166,206,354,210,33,265,20,142,42,245,182,19,217,326,343,161]
// A small illustration for each project, in a 400 x 400 artboard.
function artwork(g,i,h){
 const white='#f5faff',ink='#111932',a='hsl('+h+',95%,60%)',b='hsl('+((h+48)%360)+',100%,72%)'
 const fill=c=>g.fillStyle=c
 function box(x,y,w,d,c,r=12){
  fill(c);g.beginPath()
  if(g.roundRect)g.roundRect(x,y,w,d,r)
  else g.rect(x,y,w,d)
  g.fill()
 }
 function dot(x,y,r,c){fill(c);g.beginPath();g.arc(x,y,r,0,7);g.fill()}
 function poly(c,...p){fill(c);g.beginPath();for(let k=0;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);g.fill()}
 function line(c,w,...p){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let k=0;k<p.length;k+=2)g.lineTo(p[k],p[k+1]);g.stroke()}
 function text(s,x,y,z,c){fill(c);g.font='bold '+z+'px Arial, sans-serif';g.fillText(s,x,y)}
 function wave(x,y,n,c,seed){
  for(let j=0;j<n;j++){
   const m=6+Math.sin(j*Math.PI/n)*(15+Math.abs(Math.sin(j*.48+seed))*seed*17)
   box(x+j*10,y-m,6,m*2,c,3)
  }
 }
 function cube(x,y,r,c){
  poly(c,x-r,y,x,y-r*.5,x+r,y,x+r,y+r,x,y+r*1.5,x-r,y+r)
  poly('#ffffff52',x-r,y,x,y-r*.5,x+r,y,x,y+r*.5)
  poly('#09162e55',x,y+r*.5,x+r,y,x+r,y+r,x,y+r*1.5)
 }
 function card(x,y,w,d,c){box(x+5,y+14,w,d,'#080d2836',22);box(x,y,w,d,c,22)}
 function bars(x,y,w,c){for(let j=0;j<3;j++)box(x,y+j*24,w*(1-.14*j),9,c)}
 g.lineCap=g.lineJoin='round'
 g.save();g.translate(715,267);g.scale(.98,.98);g.rotate(i%2?.07:-.07);g.translate(-200,-200)
 switch(i){
 case 0:case 3:
  for(let j=2;j>=0;j--)card(14+j*22,74-j*22,342,238,[ink,b,white][j])
  dot(262,144,42,'#ffcf70')
  poly(a,20,270,117,138,210,238,275,179,350,270)
  poly(b,20,270,123,212,231,274,20,275)
  if(i===0){box(28,329,137,25,b);box(170,329,180,25,a);line(white,5,198,303,198,374)}
  else for(let k=0;k<8;k++)box(32+k*40,87,22,12,white,3)
  dot(184,198,56,'#ffffffec');poly(ink,170,168,213,198,170,228);break
 case 1:
  card(2,38,393,310,ink);wave(28,128,35,b,2);wave(28,259,35,'#63e3ff',3)
  line('#ffffff39',2,22,192,374,192);line(white,4,241,44,241,346);poly(white,225,44,257,44,241,65)
  box(24,312,120,14,a);box(151,312,102,14,b);break
 case 2:case 7:
  card(4,40,286,151,white);poly(white,25,175,25,220,87,174)
  card(105,216,290,139,ink);poly(ink,370,327,370,387,315,339)
  if(i===2){text('Hello',39,139,73,ink);text('Сайн уу',129,306,62,b)}
  else{dot(57,108,28,a);bars(106,86,148,'#8e9bc1');for(let j=0;j<3;j++)dot(191+55*j,286,14,b)}
  break
 case 4:case 20:
  wave(0,190,40,b,4)
  if(i===4){
   box(144,46,112,213,white,56)
   for(let j=0;j<4;j++)box(176,89+j*26,48,9,ink)
   g.beginPath();g.arc(200,204,98,0,Math.PI);g.lineWidth=15;g.strokeStyle=white;g.stroke()
   line(white,15,200,300,200,355);line(white,15,146,355,254,355)
  }else{card(33,256,340,103,white);text('⌘',49,328,59,ink);text('Нээх',153,327,54,ink)}
  break
 case 5:
  for(let j=0;j<12;j++){
   const t=j*Math.PI/6,x=200+172*Math.cos(t),y=200+172*Math.sin(t)
   line('#ffffff88',3,x,y,200,200,400-y,x);dot(x,y,12+j%3*4,j%2?b:white)
  }
  dot(200,200,93,ink);text('Ө',150,240,124,white);break
 case 6:case 13:
  card(5,32,381,321,white)
  if(i===6){
   for(let j=0;j<3;j++){box(25+j*118,57,99,17,[a,b,ink][j]);for(let k=0;k<2;k++){
    card(26+j*118,96+114*k,97,92,[ink,b,a][(k+j)%3]);dot(49+j*118,120+114*k,11,white);box(40+j*118,155+114*k,62,7,white)
   }}
  }else for(let j=0;j<3;j++){
   dot(64,90+j*100,35,[a,ink,b][j]);dot(64,81+j*100,11,white);box(44,97+j*100,40,16,white)
   box(122,72+j*100,125,13,ink);box(122,100+j*100,83,9,'#bbc4d5');box(280,74+j*100,82,30,[b,a,'#1adda2'][j])
  }
  break
 case 8:case 18:
  for(let x=0;x<6;x++)for(let y=0;y<6;y++){
   const height=i===8?4:Math.max(0,3-Math.floor(Math.hypot(x-2,y-3)))
   for(let z=0;z<=height;z++)cube(200+(x-y)*32,169+(x+y)*16-z*32,16.5,i===8?['#5952dd','#309dff','#04ccaf','#ffc14b','#ff795b'][(z+(x>3?1:0))%5]:z===height?'#82e267':'#b96c44')
  }
  if(i===18){cube(168,89,36,'#fff1cb');poly('#ee5832',105,89,167,14,232,89,170,114)}
  break
 case 9:case 11:
  dot(200,196,175,ink)
  g.save();g.beginPath();g.arc(200,196,169,0,7);g.clip()
  for(let k=0;k<24;k++){
   const x=k*21-55
   line('#455eb5',1,x,0,x,400);line('#455eb5',1,0,x,400,x)
  }
  if(i===9){
   poly('#28bf95',-20,40,213,10,287,106,151,186,172,218,64,340,0,330)
   poly('#bcdb6c',244,254,415,120,390,420,207,375)
   box(200,0,202,400,'#fbad524f',0);line(white,6,200,0,200,400)
  }else{
   const pts=[30,145,95,205,145,146,203,230,262,124,349,181]
   line(b,5,...pts);for(let j=0;j<pts.length;j+=2){dot(pts[j],pts[j+1],16,white);dot(pts[j],pts[j+1],9,a)}
  }
  g.restore();dot(200,196,12,white);break
 case 10:
  card(92,23,246,335,b);card(49,50,253,330,white);bars(77,224,191,'#a9b4c6');box(77,304,103,12,a)
  box(16,99,226,97,a);text('PDF',51,171,69,white)
  line(ink,27,220,309,368,155);line('#ffdb74',25,245,284,368,155);break
 case 12:
  card(28,23,344,354,ink);dot(200,191,146,'#b5c1de');dot(200,191,125,'#8191bc')
  poly('#e3f9ff',194,190,124,74,212,53);dot(200,191,50,ink);dot(200,191,21,b)
  line(white,21,320,324,240,224);dot(320,324,29,a);break
 case 14:
  dot(295,74,62,b);box(0,324,408,12,white)
  for(let j=0;j<3;j++){
   const x=20+j*100,y=154-j*62
   poly(white,x,y,x+96,y-24,x+96,324,x,324)
   poly(ink,x+96,y-24,x+166,y+6,x+166,324,x+96,324)
   for(let k=y+20;k<310;k+=39)box(x+14,k,70,19,'#597a99',2)
  }
  break
 case 15:
  for(let j=0;j<5;j++)box(20+j*76,52+j*51,55,301-j*51,j%2?white:b)
  line(ink,12,22,24,178,101,254,118,376,215);poly(ink,349,172,393,231,321,231);break
 case 17:
  box(30,16,340,66,'#c4edff');poly('#abeaff2b',32,82,368,82,426,320,-26,320)
  for(let j=0;j<4;j++)for(let k=0;k<7;k++){
   const x=16+k*54,y=116+j*63+Math.abs(k-3)*5
   box(x,y,43,45,j===2&&(k===3||k===4)?'#ffd451':j%2?a:b)
   box(x-2,y+31,47,15,ink)
  }
  break
 case 21:
  line(white,17,103,147,103,72,153,29,234,29,285,72,285,147)
  poly(ink,44,109,354,109,388,358,12,358)
  for(let j=0;j<3;j++)box(74+91*j,177,69,68,[a,white,b][j],18)
  box(72,286,246,11,white);break
 case 22:
  dot(209,210,182,'#ffffff35')
  for(let j=0;j<2;j++){
   const x=37+175*j,y=19+j*72
   box(x+34,y,78,63,ink);box(x+19,y+54,109,34,'#ffe6ac')
   box(x,y+82,147,202,j?white:'#ffc5d7',32)
   box(x+13,y+114,121,110,j?ink:a);text('B',x+48,y+195,72,white)
  }
  break
 case 23:
  card(66,18,269,361,white);box(91,44,219,211,ink)
  box(177,77,47,143,b);box(129,125,143,47,b)
  for(let k=0;k<18;k++)box(104+k*11,292,3+k%3*2,51,ink,0)
  line('#ff5969',5,24,314,378,314);break
 }
 g.restore()
}
const covers=projects.map(([,title],i)=>{
 const c=document.createElement('canvas')
 c.width=960;c.height=540
 const g=c.getContext('2d'),h=hues[i]
 function draw(photo){
  const bg=g.createRadialGradient(730,235,10,730,235,820)
  if(!bg)return
  bg.addColorStop(0,'hsl('+h+',83%,52%)')
  bg.addColorStop(.5,'hsl('+h+',74%,23%)')
  bg.addColorStop(1,'#080d1a')
  g.fillStyle=bg;g.fillRect(0,0,960,540)
  if(photo)g.drawImage(photo,photo.width*.14,photo.height*.16,photo.width*.72,photo.height*.72,0,0,960,540)
  else{
   g.save()
   g.translate(733,268);g.rotate(-.36)
   for(let k=0;k<5;k++){
    g.beginPath();g.ellipse(0,0,218+k*24,246+k*26,0,0,Math.PI*2)
    g.strokeStyle='rgba(255,255,255,'+(.17-k*.026)+')';g.lineWidth=2;g.stroke()
   }
   g.restore()
   g.save();g.shadowColor='#00062b66';g.shadowBlur=20;g.shadowOffsetY=10
   artwork(g,i,h);g.restore()
  }
  const shade=g.createLinearGradient(0,0,660,0)
  shade.addColorStop(0,'#030717f9');shade.addColorStop(.58,'#050b23cf');shade.addColorStop(1,'#03071700')
  g.fillStyle=shade;g.fillRect(0,0,660,540)
  g.fillStyle='hsl('+h+',100%,76%)';g.fillRect(45,59,48,7)
  g.font='bold 29px Arial, sans-serif'
  g.fillText(['AI','SOFTWARE','INTERACTIVE'][Math.floor(i/8)],112,74)
  const words=title.split(' '),lines=words.length>1?[words.slice(0,-1).join(' '),words.at(-1)]:words
  if(i===3)lines.splice(0,2,'Rainy AI','Video Studio')
  let size=88
  do{g.font='bold '+size+'px Arial, sans-serif';size-=2}
  while(size>52&&lines.some(line=>g.measureText(line).width>464))
  g.fillStyle='#fff'
  lines.forEach((line,k)=>g.fillText(line,42,298+(k-(lines.length-1)/2)*(size+9),464))
  g.font='bold 32px monospace'
  g.fillText(String(i+1).padStart(2,'0'),45,484)
  g.fillStyle='#ffffff55';g.fillRect(110,471,205,5)
  g.fillStyle='hsl('+h+',100%,76%)';g.fillRect(110,471,205*(i+1)/24,5)
 }
 draw()
 const img=new Image()
 img.onload=()=>{if(i===16||i===19){draw(img);c.dispatchEvent(new Event('paint'))}c.dataset.original='yes';loaded(true)}
 img.onerror=()=>loaded(false)
 img.src=media[i]
 return c
})
