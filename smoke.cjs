const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const THREE=require('./three.min.js')
let world,frame,camera
THREE.WebGLRenderer=class{setClearColor(){} capabilities={getMaxAnisotropy:()=>1};getPixelRatio(){return 1}setPixelRatio(){} setSize(){} render(s,c){world=s;camera=c}}
const noop=()=>{}
const context=new Proxy({},{get:()=>noop})
const el=()=>({dataset:{},style:{},addEventListener(k,f){this[k+"Event"]=f},getContext:()=>context,append:noop,prepend:noop,replaceChildren:noop,showModal:noop,close:noop})
const elements={}
THREE.TextureLoader=class{load(){} async loadAsync(path){assert.ok(fs.existsSync(path));return new THREE.Texture()}}
const env={fetch:path=>path.endsWith('.bin')?Promise.resolve({ok:true,arrayBuffer:()=>Uint8Array.from(fs.readFileSync(path)).buffer}):new Promise(noop),window:{},launch:{hidden:true},clearInterval,THREE,assert,document:{body:{classList:{add:noop,remove:noop}},querySelector:k=>elements[k]??=el(),createElement:el,documentElement:{}},matchMedia:()=>({matches:false}),Image:class{},innerWidth:1280,innerHeight:800,devicePixelRatio:1,requestAnimationFrame:fn=>{frame=fn},addEventListener:noop,console}
vm.createContext(env)
for(const f of ['language','projects','covers','app','world','scene'])vm.runInContext(fs.readFileSync(f+'.js','utf8'),env)
let cards=0
world.traverse(o=>{if(Number.isInteger(o.userData.index))cards++})
assert.equal(cards,24)
vm.runInContext(`
assert.equal(new Set(projects.map(p=>p[1])).size,24)
assert.equal($('h1').textContent,'Rainymine')
assert.equal(projects[6][1],'CIPHER-1')
assert.equal(projects[17][1],'RAINY Downloader')
assert.equal(category(6),1)
assert.equal(category(17),1)
assert.deepEqual([0,1,2].map(c=>projects.filter((_,i)=>category(i)===c).length),[7,10,7])
$('#all').onclick()
for(let i=0;i<24;i++){
 details(i)
 for(const language of [0,1]){
  en=language
  details(i)
  assert.ok(article.innerHTML.includes(projects[i][2+language]))
  assert.ok(projects[i][0].length>=2)
  for(const tech of projects[i][0])assert.ok(article.innerHTML.includes(tech))
  assert.doesNotMatch(article.innerHTML,/href|github|https?:|<a\\b/i)
 }
 $('#lang').onclick()
 assert.equal($('p').textContent,projects[i][2+en])
}
$('#next').onclick()
assert.equal(selected,0)
`,env)
console.log('24 project entries, language switching, navigation and Three.js scene graph passed')
setImmediate(()=>{
 assert.equal(elements.canvas.dataset.avatar,'ready')
 const avatar=world.children.find(o=>o.isGroup&&o.position.y===2.1)
 assert.equal(avatar.children.length,1)
 const g=avatar.children[0].geometry
 assert.equal(g.index.count,180000)
 assert.equal(g.attributes.uv.count,g.attributes.position.count)
 assert.ok(g.index.array.every(i=>i<g.attributes.position.count))
 const shader={uniforms:{},fragmentShader:THREE.ShaderLib.basic.fragmentShader,vertexShader:THREE.ShaderLib.basic.vertexShader}
 avatar.children[0].material.onBeforeCompile(shader)
 assert.ok(shader.vertexShader.includes("uHeel"))
 const rings=world.children.filter(o=>o.children.length>0&&o.children[0].userData.index!==undefined)
 assert.equal(rings.length,3)
 assert.deepEqual(rings.map(r=>r.children.length),[9,7,8])
 assert.deepEqual(rings[1].children.map(m=>m.userData.index),[5,6,2,20,3,4,8])
 const spin=deltaY=>{
  const before=rings.map(r=>r.rotation.y)
  env.onwheel({deltaY});frame(now+=80)
  return rings.map((r,i)=>r.rotation.y-before[i])
 }
 let now=0
 const slow=spin(100),fast=spin(500),reverse=spin(-900)
 assert.ok(fast.every((d,i)=>Math.abs(d)>Math.abs(slow[i])&&reverse[i]*d<0))
 assert.ok(fast[0]*fast[1]<0&&fast[1]*fast[2]<0)
 g.computeBoundingBox()
 const model=avatar.children[0]
 assert.ok(Math.abs(avatar.position.y+model.position.y+model.scale.y*g.boundingBox.min.y)<.001)
 const heel=shader.uniforms.uHeel.value
 let still=0,left=0,right=0
 for(let k=0;k<320;k++){
  frame(now+=100)
  assert.ok(heel.x>=0&&heel.y>=0&&heel.x*heel.y===0)
  assert.ok(Math.max(heel.x,heel.y)<=.062)
  if(heel.x+heel.y===0)still++
  left=Math.max(left,heel.x);right=Math.max(right,heel.y)
 }
 assert.ok(still>260&&left>.06&&right>.05)
 console.log("Scroll response, grounded soles and independent heel motion passed")
 assert.ok(g.attributes.sleeve.array.some(w=>w===255))
 const dialog=elements.dialog
 dialog.showModal=()=>dialog.open=true
 dialog.close=()=>{dialog.open=false;dialog.closeEvent()}
 assert.ok(!shader.vertexShader.includes("uGesture"))
 const {uLightFrom}=shader.uniforms
 assert.ok(!shader.fragmentShader.includes("uEyes"))
 for(let i=0;i<24;i++){
  env.innerWidth=i%2?390:1440
  env.innerHeight=i%2?844:900
  camera.aspect=env.innerWidth/env.innerHeight
  env.window.openProject(i)
  let checked=false
  for(let k=0;k<64&&!dialog.open;k++){
   frame(now+=50)
   if(k===25){
    const card=world.children.find(o=>o.renderOrder===3&&o.isMesh)
    assert.ok(card.visible)
    assert.equal(card.material.uniforms.map.value,rings.flatMap(r=>r.children).find(m=>m.userData.index===i).material.uniforms.map.value)
    checked=true
    camera.updateMatrixWorld()
    for(const dx of [-1.56,1.56]){
     const point=card.position.clone()
     point.x+=dx
     point.project(camera)
     assert.ok(Math.abs(point.x)<1&&Math.abs(point.y)<1)
    }
   }
   assert.ok(camera.position.toArray().every(Number.isFinite))
  }
  assert.ok(checked&&dialog.open)
  assert.equal(vm.runInContext('selected',env),i)
  assert.ok(Math.abs(uLightFrom.value.length()-1)<.001)
  dialog.close()
  for(let k=0;k<30;k++)frame(now+=50)
 }
 console.log('All 24 hands-down transitions, camera returns, project selections, original eyes and light uniforms passed')
 console.log('Avatar loaded, UV and triangle indices valid')
})
