const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const THREE=require('./three.min.js')
let world,frame
THREE.WebGLRenderer=class{setClearColor(){} capabilities={getMaxAnisotropy:()=>1};getPixelRatio(){return 1}setPixelRatio(){} setSize(){} render(s){world=s}}
const noop=()=>{}
const context=new Proxy({},{get:()=>noop})
const el=()=>({dataset:{},style:{},addEventListener:noop,getContext:()=>context,append:noop,prepend:noop,replaceChildren:noop,showModal:noop,close:noop})
const elements={}
THREE.TextureLoader=class{load(){} async loadAsync(path){assert.ok(fs.existsSync(path));return new THREE.Texture()}}
const env={fetch:path=>path==='assets/avatar.bin'?Promise.resolve({ok:true,arrayBuffer:()=>Uint8Array.from(fs.readFileSync(path)).buffer}):new Promise(noop),window:{},launch:{hidden:true},clearInterval,THREE,assert,document:{querySelector:k=>elements[k]??=el(),createElement:el,documentElement:{}},matchMedia:()=>({matches:false}),Image:class{},innerWidth:1280,innerHeight:800,devicePixelRatio:1,requestAnimationFrame:fn=>{frame=fn},addEventListener:noop,console}
vm.createContext(env)
for(const f of ['language','projects','covers','app','world','scene'])vm.runInContext(fs.readFileSync(f+'.js','utf8'),env)
let cards=0
world.traverse(o=>{if(Number.isInteger(o.userData.index))cards++})
assert.equal(cards,24)
vm.runInContext(`
assert.equal(new Set(projects.map(p=>p[1])).size,24)
assert.equal($('h1').textContent,'Rainymine')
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
 const shader={uniforms:{},vertexShader:THREE.ShaderLib.basic.vertexShader}
 avatar.children[0].material.onBeforeCompile(shader)
 assert.ok(shader.vertexShader.includes("uStep"))
 const rings=world.children.filter(o=>o.children.length===8&&o.children[0].userData.index!==undefined)
 assert.equal(rings.length,3)
 const spin=deltaY=>{
  const before=rings.map(r=>r.rotation.y)
  env.onwheel({deltaY});frame(now+=80)
  return rings.map((r,i)=>r.rotation.y-before[i])
 }
 let now=0
 const slow=spin(100),fast=spin(500),reverse=spin(-900)
 assert.ok(fast.every((d,i)=>Math.abs(d)>Math.abs(slow[i])&&reverse[i]*d<0))
 assert.ok(fast[0]*fast[1]<0&&fast[1]*fast[2]<0)
 const step=shader.uniforms.uStep.value
 frame(640);assert.ok(step.x===1&&step.z>.95)
 for(let k=1;k<=20;k++)frame(640+k*200)
 assert.ok(step.x===-1&&step.z>.95)
 console.log("Scroll velocity, direction and alternating steps passed")
 console.log('Avatar loaded, UV and triangle indices valid')
})
