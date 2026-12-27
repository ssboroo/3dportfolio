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
 else if(img){
 g.drawImage(img,254,68,132,132)
 }else{
 box(0,40,640,230,'#102136')
 for(let k=0;k<5;k++)box(16,67+k*36,75,9,k===0?accent:'#425775')
 if(i===8){
 // Elevation study
 for(let z=0;z<24;z++){
 g.beginPath()
 for(let x=0;x<36;x++){
 const y=170+z*4-95*Math.exp(-((x-16)**2+z*z)/85)+12*Math.cos(x*.52+z*.2)
 g.lineTo(110+x*14,y)
 }
 g.strokeStyle=z%4===0?'#fff':accent;g.lineWidth=2;g.stroke()
 }
 }else if(i===0||i===3){
 box(127,55,450,152,i===0?'#185890':'#653260')
 label(i===0?'2D   →   3D':'▶',245,151,40)
 for(let k=0;k<8;k++)box(127+k*57,218,50,24,k===2?accent:'#476584')
 }else if(i===2){
 ;['File     →    Файл','Edit     →    Засах','View   →    Харах'].forEach((s,k)=>label(s,156,103+k*56,32,k===1?accent:'#eee'))
 }else if(i===5){
 label('Аа   Өө   Үү',158,150,64,accent)
 label('МОНГОЛ ХЭЛ',163,208,26)
 }else if(i===9){
 for(let x=0;x<40;x++)for(let y=0;y<16;y++){
 const river=Math.abs(y-8-4*Math.sin(x*.27))<(x<20?1:2)
 box(115+x*12,55+y*12,12,12,river?'#48c6ed':x<20?'#41856e':'#a48f5a')
 }
 box(354,55,3,192,'white')
 }else if(i===11||i===15){
 for(let k=0;k<14;k++){
 const h=45+(i===11?k*29%126:118-k*8)
 box(128+k*33,240-h,24,h,k%3?accent:'#536e92')
 }
 if(i===15)label('CO₂',486,106,30)
 }else if(i===12){
 for(let k=0;k<144;k++)box(124+k%18*26,54+Math.floor(k/18)*25,21,20,k%11?accent:'#fa7862')
 }else if(i===14){
 for(let k=0;k<4;k++){
 box(155+k*92,105-k*16,89,145+k*16,'#d3c3b5')
 for(let j=0;j<4;j++)box(165+k*92,119-k*16+j*32,66,21,'#425770')
 }
 }else if(i===23){
 g.strokeStyle=accent;g.lineWidth=5;g.strokeRect(191,68,320,158)
 for(let k=0;k<39;k++)box(229+k*6,95,1+k%5,103,'#eee')
 box(168,141,368,5,accent)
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
 }else if([1,4,20].includes(i)){
 for(let x=0;x<80;x++){
 const h=10+Math.abs(Math.sin(x*.28+i)*Math.cos(x*.07))*138
 if(i===1)box(120+x*6,105-h/5,4,h*.4,'#b8c7fe')
 box(120+x*6,i===1?195-h/5:148-h/2,4,i===1?h*.4:h,x<42?accent:'#778fb6')
 }
 box(i===20?260:370,57,2,190,'white')
 }else{
 for(let k=0;k<3;k++){
 const x=119+k*164
 box(x,60,150,174,'#203656')
 box(x+12,73,126,68,k===1?accent:'#6785ab')
 label((i===6?['AI','UX','QA']:['01','02','03'])[k],x+24,120,30,'#132137')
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
