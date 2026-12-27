// Camera path and world adapted from xlDuarte/web3d. See WEB3D-LICENSE.txt.
function buildScene(T){
 const canvas=document.querySelector('canvas')
 const renderer=new T.WebGLRenderer({canvas,antialias:true})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(50,1,.1,800)
 const v=(...a)=>new T.Vector3(...a),{lerp,damp,clamp,smoothstep}=T.MathUtils
 const U={}
 for(const [key,value] of Object.entries({Time:0,Reveal:0,Glow:v(...PALETTE.glow[0]),Fog:v(5/255,8/255,15/255),Bg:v(),LightDir:v(0,.1,-1).normalize(),Core:v(...PALETTE.core[0]),Amb:v(...PALETTE.amb[0]),Tint:v(...PALETTE.tint[0]),Shock:-1,ShockSpeed:13}))U['u'+key]={value}
 const palette=hues.map(h=>new T.Color().setHSL(h/360,.86,.57))
 U.uAccent={value:palette[selected].clone()}
 const lightFrom={value:v(0,0,-1)}
 U.uLightFrom=lightFrom
 const {rings,panels,dome,ripple,dust}=buildWorld(scene,renderer,U,new T.TextureLoader())
 panels.forEach((panel,i)=>{
  const tex=new T.CanvasTexture(covers[i])
  covers[i].addEventListener("paint",()=>tex.needsUpdate=true)
  tex.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())

  panelUniforms(panel).map.value=tex
 })
 let quality=1,slow=0,stillKey=null
 const gl=renderer.getContext?.(),debug=gl?.getExtension("WEBGL_debug_renderer_info")
 if(debug&&/swiftshader|llvmpipe/i.test(gl.getParameter(debug.UNMASKED_RENDERER_WEBGL)))quality=.55
 function resize(){
  cam.aspect=innerWidth/innerHeight
  cam.fov=360/Math.PI*Math.atan(TAN*Math.max(1,1.02/cam.aspect))
  cam.updateProjectionMatrix()
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.6,Math.sqrt(2100000/(innerWidth*innerHeight)))*quality);renderer.setSize(innerWidth,innerHeight)
  dust.material.uniforms.uPx.value=innerHeight/900*renderer.getPixelRatio()
 }
 resize();addEventListener('resize',resize)
 const avatar=new T.Group();avatar.position.y=2.1;scene.add(avatar)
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
 function halo(parent,r,y,mat){
 const ring=mesh(parent,new T.TorusGeometry(r,.012,5,100),mat,0,y,0)
 ring.rotation.x=Math.PI/2
 }
 // Segmented pressure suit. Local pivots separate chest movement from feet.
 const body=new T.Group();avatar.add(body)
 function part(parent,x,y,z,w,h,d,mat){
 const obj=mesh(parent,new T.SphereGeometry(1,14,10),mat,x,y,z);obj.scale.set(w,h,d);return obj
 }
 for(const s of [-1,1]){
 part(avatar,s*.32,-.78,0,.265,.67,.28,black).rotation.z=s*.12
 part(avatar,s*.41,-1.53,0,.225,.51,.23,coat)
 part(avatar,s*.4,-1.2,.15,.21,.21,.16,silver)
 part(avatar,s*.44,-1.92,.1,.26,.18,.39,black)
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
 // Baked shading from the supplied GLB. Keep the suit until both assets are ready.
 const pose={value:v()},heel={value:new T.Vector2()}
 const gesture={value:v()}
 // Quiet standing, with brief, unevenly spaced heel releases.
 function footwork(time){
  const phase=time%32
  function release(start,rise,settle){
   const u=phase-start
   return smoothstep(u,0,rise)*(1-smoothstep(u,rise,rise+settle))
  }
  heel.value.set(.061*release(4.1,.63,.94)+.042*release(26,.55,.8),
                 .052*release(16.3,.72,1.08))
 }
 // Deform in model space (metres), with a smooth neck joint and planted feet.
 function animateSuit(shader){
  shader.uniforms.uPose=pose
  shader.uniforms.uHeel=heel
  Object.assign(shader.uniforms,{uGesture:gesture,uAccent:U.uAccent,uLightFrom:lightFrom})
  shader.vertexShader=`
   uniform vec3 uPose,uGesture;
   uniform vec2 uHeel;
   attribute float sleeve;
   varying vec3 vRest,vSuitNormal;
   vec2 turnJoint(vec2 p,float a){
    float c=cos(a),s=sin(a);
    return mat2(c,s,-s,c)*p;
   }
  `+shader.vertexShader.replace('#include <begin_vertex>',`
   vRest=position;
   vSuitNormal=normal;
   vec3 transformed=position;
   float chest=smoothstep(.98,1.39,position.y)*(1.-smoothstep(1.49,1.67,position.y));
   float neck=smoothstep(1.52,1.68,position.y);
   vec3 p=position-vec3(0.,1.59,0.);
   vec2 a=uPose.xy*neck;
   p.xz=mat2(cos(a.x),-sin(a.x),sin(a.x),cos(a.x))*p.xz;
   p.yz=mat2(cos(a.y),sin(a.y),-sin(a.y),cos(a.y))*p.yz;
   transformed=p+vec3(0.,1.59,0.);
   // Bend from the wrist inward, then lift the sleeve around the shoulder.
   float side=sign(position.x);
   float amount=uGesture.x;
   if(sleeve>0. && side*uGesture.y>0.){
    vec3 arm=position;
    float forearm=1.-smoothstep(1.105,1.25,position.y);
    float hand=1.-smoothstep(.935,1.015,position.y);
    vec3 wrist=vec3(.294*side,.973,.004);
    vec3 elbow=vec3(.25*side,1.18,-.074);
    vec3 shoulder=vec3(.19*side,1.46,-.062);
    arm.xy=wrist.xy+turnJoint(arm.xy-wrist.xy,-side*.13*amount*hand);
    arm.xy=elbow.xy+turnJoint(arm.xy-elbow.xy,side*.53*amount*forearm);
    arm-=shoulder;
    arm.xy=turnJoint(arm.xy,side*amount*(.99+uGesture.z));
    arm.xz=turnJoint(arm.xz,-side*.34*amount);
    transformed=mix(transformed,arm+shoulder,sleeve);
    vSuitNormal.xy=turnJoint(normal.xy,side*amount*(.99+uGesture.z+.53*forearm)*sleeve);
    vSuitNormal.xz=turnJoint(vSuitNormal.xz,-side*.34*amount*sleeve);
   }
   // The shoulder line follows the gaze.
   float turn=uPose.x*.32*mix(smoothstep(.95,1.48,position.y),1.,sleeve);
   transformed.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*transformed.xz;

   transformed.y+=uPose.z*.009*smoothstep(1.08,1.46,position.y);
   transformed.z+=uPose.z*.011*chest*smoothstep(-.06,.12,position.z);
   // Pivot around the ball of the foot. Front soles, hands and pelvis stay fixed.
   float angle=position.x>0.?uHeel.x:uHeel.y;
   float y=position.y;
   float sole=1.-smoothstep(.10,.21,y);
   float back=max(.072-position.z,0.);
   float pivot=angle*(1.-smoothstep(.035,.072,position.z));
   float raise=back*sin(pivot)+(.006-y)*(1.-cos(pivot));
   float reach=(y-.006)*sin(pivot)+back*(1.-cos(pivot));
   float shin=1.-smoothstep(.12,.52,y);
   float knee=smoothstep(.14,.5,y)*(1.-smoothstep(.5,.86,y));
   float trouser=1.-smoothstep(.18,.23,abs(position.x));
   transformed.y+=mix(angle*trouser*(.13*shin+.06*knee),raise,sole);
   transformed.z+=mix(angle*trouser*(.10*shin+.36*knee),reach,sole);
  `)
  shader.fragmentShader=`
   varying vec3 vRest,vSuitNormal;
   uniform vec3 uAccent,uLightFrom;
  `+shader.fragmentShader.replace('#include <opaque_fragment>',`
   vec3 N=normalize(vSuitNormal);
   float cloth=smoothstep(.11,.22,vRest.y)*(1.-smoothstep(1.49,1.6,vRest.y));
   cloth*=1.-step(.23,abs(vRest.x))*(1.-smoothstep(.935,1.,vRest.y));
   float rim=pow(1.-abs(N.z),2.);
   float diffuse=max(0.,dot(N,uLightFrom));
   outgoingLight+=cloth*uAccent*(.014+.18*diffuse+.12*rim*diffuse);
   #include <opaque_fragment>
  `)
 }
 async function loadAvatar(){
  const [data,map,weights]=await Promise.all([
   fetch('assets/avatar.bin').then(r=>{
    if(!r.ok)throw Error('Avatar geometry '+r.status)
    return r.arrayBuffer()
   }),
   new T.TextureLoader().loadAsync('assets/avatar.webp'),
   fetch('assets/sleeves.bin').then(r=>r.ok?r.arrayBuffer():null).catch(()=>null)
  ])
  // Little-endian vertex count, signed XYZ at 1/16000, normalized UV, triangle indices.
  const n=new DataView(data).getUint32(0,true),offset=4+10*n
  if(!n||n>65535||offset>=data.byteLength||(data.byteLength-offset)%6)throw Error('Invalid avatar')
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(data,4,3*n),x=>x/16000),3))
  geo.setAttribute('uv',new T.BufferAttribute(new Uint16Array(data,4+6*n,2*n),2,true))
  geo.setIndex(new T.BufferAttribute(new Uint16Array(data,offset),1))
  geo.computeVertexNormals()
  const sleeve=weights?.byteLength===n?new Uint8Array(weights):new Uint8Array(n)
  geo.setAttribute('sleeve',new T.BufferAttribute(sleeve,1,true))
  map.flipY=false
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())
  const model=new T.Mesh(geo,new T.MeshBasicMaterial({map,side:T.DoubleSide}))
  model.material.onBeforeCompile=animateSuit
  model.scale.setScalar(4.1/1.9)
  model.position.y=-avatar.position.y
  avatar.clear()
  avatar.add(model)
  stillKey=null
  canvas.dataset.avatar='ready'
 }
 loadAvatar().catch(error=>console.warn('Using fallback suit',error))
 let target=0,q=0,last=0,t=0,drag=null,hover=null,flight=null,shock=-1,focus=-1
 const ray=new T.Raycaster(),pointer=new T.Vector2(),look=v(),up=v(0,1,0)
 function hit(e){
  pointer.set(2*e.clientX/innerWidth-1,1-2*e.clientY/innerHeight)

  ray.setFromCamera(pointer,cam)
  return ray.intersectObjects(panels,false)[0]?.object
 }
 let pendingSpin=0
 function scroll(d){
  if(flight||modal.open||launch.hidden===false)return
  focus=-1;target=clamp(target+d,0,1)
  if(!paused)pendingSpin=clamp(pendingSpin+d*2.25,-3.2,3.2)
 }
 onwheel=e=>{if(!e.ctrlKey)scroll(e.deltaY*(e.deltaMode?18:1)/2200)}
 addEventListener('keydown',e=>{
  if(e.key==='Escape'&&flight&&!modal.open)flight.back=true
  if(e.key==='ArrowDown'||e.key==='ArrowUp')scroll(e.key==='ArrowDown'?.1:-.1)
 })
 canvas.onpointerdown=e=>{
  if(flight||!e.isPrimary)return
  canvas.setPointerCapture(e.pointerId)
  drag={x:e.clientX,y:e.clientY,m:hit(e),distance:0}
 }
 canvas.onpointermove=e=>{
  if(flight)return
  if(drag){
   const dx=e.clientX-drag.x,dy=e.clientY-drag.y
   drag.distance+=Math.hypot(dx,dy)
   if(Math.abs(dy)>Math.abs(dx))scroll(-dy/innerHeight*1.45)
   else{focus=-1;for(const ring of drag.m?[drag.m.parent]:rings)ring.rotation.y-=dx*.006}
   drag.x=e.clientX;drag.y=e.clientY
  }else{
   hover=hit(e);canvas.style.cursor=hover?'pointer':'grab'
   canvas.title=hover?projects[hover.userData.index][1]:''
  }
 }
 canvas.onpointerleave=()=>{hover=null;pointer.set(0,0)}
 canvas.onpointercancel=()=>{drag=null}
 canvas.onpointerup=()=>{
  const d=drag;drag=null
  if(d?.m&&d.distance<10)fly(d.m)
 }
 // Share the selected texture without duplicating its GPU storage.
 const showcase=new T.Mesh(new T.PlaneGeometry(3.12,1.755),panels[0].material.clone())
 showcase.visible=false
 showcase.renderOrder=3
 scene.add(showcase)
 function fly(m){
  if(flight||modal.open)return
  stopTour();select(m.userData.index)
  if(paused){details(selected);return}
  hover=null
  const ring=m.parent,angle=ring.rotation.y+m.rotation.y
  const side=Math.sin(angle)>0?-1:1
  const delta=-side*.72-angle
  const card=panelUniforms(showcase),source=panelUniforms(m)
  card.map.value=source.map.value
  card.uNeon.value.copy(source.uNeon.value)
  card.uReveal.value=1
  card.uHover.value=.48
  showcase.visible=true
  flight={m,k:0,back:false,start:ring.rotation.y,side,
    sweep:Math.atan2(Math.sin(delta),Math.cos(delta))}
  document.body.classList.add('flying')
 }
 $('#open').onclick=()=>fly(panels[selected])
 modal.addEventListener('close',()=>{if(flight&&flight.k===1)flight.back=true})
 window.focusProject=i=>{if(!flight&&!modal.open){target=.68;focus=i}}
 window.openProject=i=>{
  if(flight||paused){details(i);return}
  modal.close()
  fly(panels[i])
 }
 const hero=$('#hero')
 function draw(now){
  requestAnimationFrame(draw)
  const dt=Math.min(.4,(now-last)/1000);last=now
  if(modal.open||!launch.hidden)return
  const key=[target,selected,hover?.userData.index,innerWidth,innerHeight,...rings.map(r=>r.rotation.y)].join('/')
  if(paused&&!flight&&key===stillKey)return
  stillKey=paused&&!flight?key:null
  if(!paused&&dt>.075&&quality>.48){
   if(++slow>=3){quality*=.76;slow=0;resize()}
  }else slow=0
  if(!paused)t+=dt
  if(!flight)q=paused?target:damp(q,target,6,dt)
  if(flight){
   const f=flight
   f.k=clamp(f.k+(f.back?-1/1.28:1/2.85)*Math.min(dt,.085),0,1)
   f.m.parent.rotation.y=f.start+f.sweep*smoothstep(f.k,0,.35)
  }
  const phase=flight?.k||0
  const approach=smoothstep(phase,0,.32)
  const view=lerp(q,1,approach)
  const reveal=smoothstep(view,.06,.38),e=smoothstep(view,.16,1)
  // Fit the opening rings between the captions. Restore the gallery lens on descent.
  const gallery=Math.max(1,1.02/cam.aspect)
  const opening=cam.aspect>1?Math.max(1,1.65/cam.aspect):Math.max(2.04,gallery)
  const fov=360/Math.PI*Math.atan(TAN*lerp(opening,gallery,reveal))
  if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
  const alpha=1-smoothstep(q,.025,.21)
  hero.style.opacity=alpha
  hero.style.visibility=alpha<.01?'hidden':'visible'
  $('#tip').style.opacity=alpha
  if(q>.98&&shock<0&&!paused)shock=t
  if(q<.88)shock=-1
  U.uShock.value=shock<0?-1:t-shock
  U.uTime.value=t;U.uReveal.value=reveal
  const chosen=flight?.m||hover||panels[selected]
  const watching=flight||focus>=0||hover
  const destination=chosen.localToWorld(v(0,PANEL_H/2,-CFG.R))
  const present=smoothstep(phase,.16,.41)
  if(flight)destination.lerp(v(flight.side*3.21,3.50,-1.48),present)
  const light=lightFrom.value
  light.copy(destination).sub(v(0,2.4,0)).normalize()
  const accent=U.uAccent.value.lerp(palette[chosen.userData.index],paused?1:1-Math.exp(-4*dt))
  U.uBg.value.set(.965,.978,1.)
  renderer.setClearColor(0xf6f9ff)
  ripple.material.uniforms.uAmt.value=.22*(1-reveal)
  if(canvas.dataset.avatar){
   if(!paused){
    const breath=Math.sin(t*1.46+.19*Math.sin(t*.73))
    const side=flight?.side||(destination.x<0?-1:1)
    const pitch=Math.atan2(destination.y-3.6,Math.hypot(destination.x,destination.z))
    const attention=flight?smoothstep(phase,.09,.27):watching?1:0
    const yaw=lerp(pointer.x*.38+.23*Math.sin(t*1.08)*Math.cos(t*.32),side*(flight?.94:Math.min(.82,Math.abs(destination.x)*.1)),attention)
    const tilt=lerp(-pointer.y*.18+.055*Math.sin(t*1.65),-pitch*.78,attention)
    pose.value.x=damp(pose.value.x,yaw,7,dt)
    pose.value.y=damp(pose.value.y,tilt,7,dt)
    const raise=smoothstep(phase,.20,.42)*(1-smoothstep(phase,.76,.92))
    gesture.value.set(raise,side,Math.atan2(destination.y-3.1,3.2)*.93)
    pose.value.z=breath
    footwork(t)
    heel.value.multiplyScalar(1-approach)
   }
  }
  else {body.position.y=.025*Math.sin(t*2);head.rotation.y=.22*Math.sin(t*.8)}
  cam.position.set(0,lerp(CAM_TOP,1.7,1-(1-e)**2),10.4*e*e)
  cam.up.set(0,0,-1).lerp(up,smoothstep(e,0,.6)).normalize()
  look.set(0,lerp(2,3.1,e*e),0)
  if(paused||flight||focus>=0||modal.open)pendingSpin=0
  const spin=pendingSpin*(1-Math.exp(-9*dt))
  pendingSpin-=spin
  rings.forEach((ring,j)=>{
   ring.rotation.y+=spin*[1,-.84,1.13][j]
   if(flight||drag)return
   if(focus>=0&&panels[focus].parent===ring){
    const a=-.76-panels[focus].rotation.y-ring.rotation.y
    ring.rotation.y+=Math.atan2(Math.sin(a),Math.cos(a))*(paused?1:1-Math.exp(-5*dt))
   }else if(!paused)ring.rotation.y+=CFG.speeds[j]*dt*(hover ? .12 : 1)
  })
  panels.forEach(m=>{
   const u=panelUniforms(m),i=m.userData.index
   const k=paused||flight?1:smoothstep(t,m.userData.delay*.4,m.userData.delay*.4+1)
   const bump=shock<0?0:Math.exp(-(((t-shock-.93-(2-Math.floor(i/8))*.07)/.16)**2))
   m.position.y=(k-1)*3.2+bump*.35
   u.uFlash.value=bump;u.uOpacity.value=k*(1-present*(m===flight?.m?1:.83))
   const emphasis=hover===m?1:i===selected?.68:0
   u.uHover.value=paused?emphasis:damp(u.uHover.value,emphasis,10,dt)
   u.uDim.value=damp(u.uDim.value,hover&&hover!==m?1:0,9,dt)
   m.scale.set(1,1+.065*u.uHover.value,1-.04*u.uHover.value)
  })
  if(flight){
   const f=flight
   // Stage the selected card just beyond the fingertips, then dolly straight toward it.
   const portrait=smoothstep(f.k,.12,.4)
   const zoom=smoothstep(f.k,.61,1)
   showcase.position.copy(destination)
   showcase.scale.setScalar(lerp(1.9,1,present))
   showcase.rotation.y=-f.side*.28*(1-present)
   panelUniforms(showcase).uOpacity.value=present
   const distance=Math.max(4.65,3.98/(TAN*gallery*cam.aspect))
   cam.position.lerp(v(f.side*1.34,3.48,distance),portrait)
   look.lerp(v(f.side*1.72,3.12,0),portrait)
   const gap=Math.max(1.755/(1.56*TAN*gallery),3.12/(1.7*TAN*gallery*cam.aspect))
   cam.position.lerp(v(destination.x,destination.y,destination.z+gap),zoom)
   look.lerp(destination,zoom)
   if(f.k===1&&!f.back)details(f.m.userData.index)
   if(!f.k&&f.back){showcase.visible=false;flight=null;document.body.classList.remove('flying')}
  }
  cam.lookAt(look);dome.position.copy(cam.position)
  renderer.render(scene,cam)
 }
 draw(0)
}
try{buildScene(THREE)}catch(error){
 console.warn(error);$('#pause').hidden=true
 if(typeof loaded==='function'){loaded(false);loaded(false)}
 if(!launch.hidden){const observer=new MutationObserver(()=>{if(launch.hidden){observer.disconnect();gallery()}});observer.observe(launch,{attributes:true})}else gallery()
}
if(typeof loaded==='function')loaded(true)
