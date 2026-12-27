const media={"10":"media/RainyPDF.png","16":"media/Ub-delivery-simulator.jpg","18":"media/Rainy_island.png","19":"media/Morinuraldaan.jpg"}
const websites=[3,4,6,7,9,11,13,14,15,17,18,21,22,23]
const covers=projects.map(([repo,title],i)=>{
 const c=document.createElement('canvas')
 c.width=640;c.height=360
 const g=c.getContext('2d')
 function box(x,y,w,h,color){g.fillStyle=color;g.fillRect(x,y,w,h)}
 function label(s,x,y,size,color='#fff'){
 g.fillStyle=color;g.font='bold '+size+'px Arial';g.fillText(s,x,y,580)
 }
 const web=websites.includes(i),accent=['#70ddff','#e695ff','#66efc7','#ffb272','#a7a5ff'][i%5]
 function paint(img){
 box(0,0,640,360,'#0a1729')
 const photo=img&&[16,19].includes(i)
 if(photo)g.drawImage(img,0,0,640,360)
 else if(img||[2,5,12,20].includes(i)){
 if(img)g.drawImage(img,254,68,132,132)
 else label(title.split(' ').map(w=>w[0]).join('').slice(0,2),254,176,98,accent)
 }else{
 box(0,40,640,230,'#102136')
 for(let k=0;k<5;k++)box(16,67+k*36,75,9,k===0?accent:'#425775')
 if([8,9,11,14].includes(i)){
 // Elevation study
 for(let z=0;z<24;z++){
 g.beginPath()
 for(let x=0;x<36;x++){
 const y=170+z*4-95*Math.exp(-((x-16)**2+z*z)/85)+12*Math.cos(x*.52+z*.2)
 g.lineTo(110+x*14,y)
 }
 g.strokeStyle=z%4===0?'#fff':accent;g.lineWidth=2;g.stroke()
 }
 }else if(i===7){
 for(let k=0;k<4;k++)box(k%2?325:120,60+k*47,255,34,k%2?accent:'#365475')
 }else if(i===22){
 box(0,40,640,225,'#f2c9c8')
 label('BEAUTY',48,148,46,'#572546')
 label('DROP',48,196,46,'#572546')
 for(let x=344;x<590;x+=88){
 box(x,104,70,131,'#af5175')
 box(x+15,71,40,33,'#68354a')
 label('B',x+20,183,38)
 }
 }else if(i===21){
 label('DIGITAL TOOLS',120,92,28,accent)
 for(let k=0;k<3;k++){
 const x=120+k*163
 box(x,114,148,122,'#203656')
 label(['</>','▶','⚙'][k],x+46,178,35)
 box(x+14,201,120,16,accent)
 }
 }else if(i===17){
 for(let row=0;row<5;row++)for(let x=0;x<12;x++)box(135+x*39,73+row*36,27,22,(x+row)%5?accent:'#324970')
 }else if([0,1,3,4].includes(i)){
 for(let x=0;x<80;x++){
 const h=10+Math.abs(Math.sin(x*.28+i)*Math.cos(x*.07))*138
 box(120+x*6,148-h/2,4,h,x<42?accent:'#778fb6')
 }
 box(370,57,2,190,'white')
 }else{
 for(let k=0;k<3;k++){
 const x=119+k*164
 box(x,60,150,174,'#203656')
 box(x+12,73,126,68,k===1?accent:'#6785ab')
 label(['01','02','03'][k],x+24,120,30,'#132137')
 box(x+12,159,80,10,'#e8f2ff');box(x+12,188,118,7,'#667b98')
 }
 }
 }
 if(web){
 box(0,0,640,39,'#dce6ef')
 for(let k=0;k<3;k++){g.fillStyle=['#f86e70','#f2ba60','#38bc88'][k];g.beginPath();g.arc(20+k*19,20,6,0,7);g.fill()}
 label(title,94,27,19,'#182339')
 }
 box(0,265,640,95,'#061021ee')
 label(title,22,327,42)
 label(String(i+1).padStart(2,'0'),572,324,26,accent)
 g.strokeStyle=accent;g.lineWidth=4;g.strokeRect(0,0,640,360)
 }
 paint()
 if(media[i]){
 const img=new Image()
 img.onload=()=>{paint(img);c.dataset.original='yes';c.dispatchEvent(new Event('paint'))}
 img.src=media[i]
 }
 return c
})
