function buildScene(T){
 const canvas=document.querySelector('canvas')
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true})
 const scene=new T.Scene(),cam=new T.OrthographicCamera()
 cam.position.set(0,1.6,16);cam.lookAt(0,0,0)
 const base={}
 function resize(){
 const w=innerWidth,h=innerHeight,portrait=w<=760&&h>560
 const scale=portrait?Math.min(w/11,h/15):Math.min(w/17,h/10)
 const x=portrait?.5:.665,y=portrait?.355:.5
 Object.assign(base,{left:-x*w/scale,right:(1-x)*w/scale,top:y*h/scale,bottom:(y-1)*h/scale})
 Object.assign(cam,base)
 cam.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(w,h)
 }
 resize();addEventListener('resize',resize)
 const cyan=new T.MeshBasicMaterial({color:0x7bffff})
 function metal(color){return new T.MeshStandardMaterial({color,metalness:.42,roughness:.48,flatShading:true})}
 const coat=metal(0x274465),black=metal(0x101932),silver=metal(0x90afc7)
 function mesh(parent,geo,mat,x,y,z){
 const obj=new T.Mesh(geo,mat);parent.add(obj);obj.position.set(x,y,z);return obj
 }
 function light(x,y,z,color,n){
 const l=new T.DirectionalLight(color,n);l.position.set(x,y,z);scene.add(l)
 }
 light(-4,6,3,0xe1faff,3);light(3,3,-3,0x00eaff,7);light(4,0,2,0x438fff,2)
 scene.add(new T.HemisphereLight(0xb8dcff,0x163257,1))
 let seed=32
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 const stars=new T.BufferGeometry()
 stars.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:1500},(_,i)=>i%3===2?-8:(rand()-.5)*26),3))
 scene.add(new T.Points(stars,new T.PointsMaterial({color:0x91deff,size:1.25})))
 // Basalt summit with a level landing surface
 const rock=metal(0x192840)
 mesh(scene,new T.CylinderGeometry(1.27,2.4,2,12),rock,0,-3.08,0)
 for(let i=0;i<85;i++){
 const a=rand()*6.28,r=.95+rand()*2.9
 const m=mesh(scene,new T.DodecahedronGeometry(.45+rand()*.6),rock,r*Math.sin(a),-2.44-r*.55,r*Math.cos(a))
 m.scale.y=1.35;m.rotation.z=rand()-.5
 }
 function halo(parent,r,y,mat){
 const ring=mesh(parent,new T.TorusGeometry(r,.012,5,100),mat,0,y,0)
 ring.rotation.x=Math.PI/2
 }
 halo(scene,1.19,-2.065,cyan)
 // Segmented pressure suit. Local pivots separate chest movement from feet.
 const body=new T.Group();scene.add(body)
 function part(parent,x,y,z,w,h,d,mat){
 const obj=mesh(parent,new T.SphereGeometry(1,14,10),mat,x,y,z);obj.scale.set(w,h,d);return obj
 }
 for(const s of [-1,1]){
 part(scene,s*.32,-.78,0,.265,.67,.28,black).rotation.z=s*.12
 part(scene,s*.41,-1.53,0,.225,.51,.23,coat)
 part(scene,s*.4,-1.2,.15,.21,.21,.16,silver)
 part(scene,s*.44,-1.92,.1,.26,.18,.39,black)
 part(body,s*.66,.66,0,.26,.3,.31,silver)
 part(body,s*.74,.32,0,.21,.44,.22,coat).rotation.z=s*.22
 part(body,s*.83,-.27,.05,.19,.4,.22,coat)
 part(body,s*.84,-.61,.08,.16,.23,.18,black)
 mesh(body,new T.CylinderGeometry(.19,.185,.055,16),cyan,s*.83,-.42,.05)
 }
 part(body,0,-.12,0,.56,.36,.36,black)
 mesh(body,new T.CylinderGeometry(.66,.48,1.08,12),coat,0,.39,0).scale.z=.64
 part(body,0,.64,.22,.59,.33,.25,silver)
 mesh(body,new T.BoxGeometry(.32,.1,.06),black,0,.64,.47)
 mesh(body,new T.BoxGeometry(.23,.035,.07),cyan,0,.64,.48)
 mesh(body,new T.CylinderGeometry(.39,.43,.19,16),black,0,1,0)
 halo(body,.39,1.045,cyan)
 const head=new T.Group();body.add(head);head.position.y=1.49
 part(head,0,0,0,.5,.52,.48,silver)
 part(head,0,0,.185,.49,.39,.41,black)
 part(head,0,.06,.55,.36,.024,.065,cyan)
 const cards=[],rings=[]
 for(let j=0;j<3;j++){
 const ring=new T.Group();scene.add(ring);rings.push(ring)
 ring.position.y=1.68-j*1.61
 halo(ring,4.12,0,new T.MeshBasicMaterial({color:0x6de9ff,transparent:true,opacity:.25}))
 for(let k=0;k<8;k++){
 const i=j*8+k,c=covers[i]
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace
 c.addEventListener('paint',()=>tex.needsUpdate=true)
 const panel=mesh(ring,new T.PlaneGeometry(2.34,1.31),new T.MeshBasicMaterial({map:tex,transparent:true}),0,0,0)
 panel.userData.index=i;cards.push(panel)
 }
 }
 const ray=new T.Raycaster()
 let stillFrame=''
 let start=null,hover=null,journey=null,phase=0,angle=0,time=0
 const home=cam.position.clone(),orientation=cam.quaternion.clone()
 function pick(e){
  ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
  return ray.intersectObjects(cards.filter(m=>m.visible))[0]?.object||null
 }
 function point(panel){
  hover=panel
  canvas.style.cursor=panel?'pointer':'grab'
 }
 canvas.onpointermove=e=>{
  if(!journey&&start===null&&e.pointerType!=='touch')point(pick(e))
 }
 canvas.onpointerleave=canvas.onpointercancel=()=>{point(null);start=null}
 canvas.onpointerdown=e=>{
  if(journey||!e.isPrimary||e.button!==0)return
  start=e.clientX;canvas.setPointerCapture(e.pointerId)
 }
 canvas.onpointerup=e=>{
  if(start===null||!e.isPrimary)return
  const dx=start-e.clientX;start=null
  if(Math.abs(dx)>24){point(null);select(selected+Math.sign(dx));return}
  const hit=pick(e)
  if(hit)fly(hit)
 }
 function fly(panel){
  if(journey||modal.open)return
  const index=panel.userData.index
  if(paused||!panel.visible){details(index);return}
  select(index);point(null)
  const rotation=panel.getWorldQuaternion(new T.Quaternion())
  const destination=panel.getWorldPosition(new T.Vector3())
  destination.add(new T.Vector3(0,0,3).applyQuaternion(rotation))
  journey={panel,rotation,destination,amount:0,back:false}
  document.body.classList.add('flying')
 }
 $('#open').onclick=()=>fly(cards[selected])
 modal.addEventListener('close',()=>{if(journey)journey.back=true})
 addEventListener('keydown',e=>{if(e.key==='Escape'&&journey&&!modal.open)journey.back=true})
 function travel(dt){
  const j=journey
  j.amount=T.MathUtils.clamp(j.amount+(j.back?-dt/.52:dt/.84),0,1)
  const t=T.MathUtils.smootherstep(j.amount,0,1)
  cam.position.lerpVectors(home,j.destination,t)
  cam.quaternion.slerpQuaternions(orientation,j.rotation,t)
  const width=base.right-base.left,height=base.top-base.bottom
  const cx=(base.right+base.left)*.5*(1-t),cy=(base.top+base.bottom)*.5*(1-t)
  Object.assign(cam,{left:cx-width/2,right:cx+width/2,top:cy+height/2,bottom:cy-height/2})
  cam.zoom=T.MathUtils.lerp(1,.88*Math.min(width/2.34,height/1.31)/j.panel.scale.x,t)
  cam.updateProjectionMatrix()
  for(const m of cards){
   m.material.opacity=T.MathUtils.lerp(m.userData.baseOpacity,m===j.panel?1:0,t)
  }
  j.panel.renderOrder=10
  j.panel.material.depthTest=t<.15
  if(j.amount===1&&!j.back)details(j.panel.userData.index)
  if(j.back&&j.amount===0){
   j.panel.renderOrder=0;j.panel.material.depthTest=true
   journey=null;document.body.classList.remove('flying')
  }
 }
 function countLoaded(){return typeof count==='number'?count:0}
 function draw(now){
 requestAnimationFrame(draw)
 const dt=Math.min(.05,(now-time)/1000);time=now
 if(modal.open)return
 if(journey){travel(dt);renderer.render(scene,cam);return}
 const frameKey=[selected,hover?.id,innerWidth,innerHeight,countLoaded(),en].join('/')
 if(paused&&frameKey===stillFrame)return
 stillFrame=paused?frameKey:''
 if(!paused)phase+=dt
 body.position.y=.025*Math.sin(phase*2)
 head.rotation.y=.23*Math.sin(phase*.8)
 const target=-(selected%8)*Math.PI/4-.72
 const delta=target-angle
 angle+=Math.atan2(Math.sin(delta),Math.cos(delta))*(paused?1:Math.min(1,dt*6))
 cards.forEach((m,i)=>{
 const a=angle+i%8*Math.PI/4+.085*Math.sin(phase*.52)
 const z=Math.cos(a)
 m.position.set(4.12*Math.sin(a),0,4.12*z)
 m.visible=Math.abs(m.position.x)>1.99
 m.rotation.y=-.36*Math.sin(a)
 m.material.opacity=i===selected?1:z>0?.92:.4
 if(m===hover)m.material.opacity=1
 m.userData.baseOpacity=m.material.opacity
 const size=(i===selected?1.06:z>0?.94:.76)*(m===hover?1.14:1)
 m.scale.setScalar(paused?size:T.MathUtils.damp(m.scale.x,size,14,dt))
 })
 renderer.render(scene,cam)
 }
 draw(0)
}
try{buildScene(THREE)}catch(error){console.warn(error);$('#pause').hidden=true;if(typeof launch!=='undefined'&&!launch.hidden){const observer=new MutationObserver(()=>{if(launch.hidden){observer.disconnect();gallery()}});observer.observe(launch,{attributes:true})}else gallery()}

if(typeof loaded==="function")loaded(true)
