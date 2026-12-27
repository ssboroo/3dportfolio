const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const THREE=require('./three.min.js')
let world
THREE.WebGLRenderer=class{setPixelRatio(){} setSize(){} render(s){world=s}}
const noop=()=>{}
const context=new Proxy({},{get:()=>noop})
const el=()=>({dataset:{},style:{},addEventListener:noop,getContext:()=>context,append:noop,prepend:noop,replaceChildren:noop,showModal:noop,close:noop})
const elements={}
const env={THREE,assert,document:{querySelector:k=>elements[k]??=el(),createElement:el,documentElement:{}},matchMedia:()=>({matches:false}),Image:class{},innerWidth:1280,innerHeight:800,devicePixelRatio:1,requestAnimationFrame:noop,addEventListener:noop,console}
vm.createContext(env)
for(const f of ['projects','covers','app','scene'])vm.runInContext(fs.readFileSync(f+'.js','utf8'),env)
let cards=0
world.traverse(o=>{if(o.geometry?.type==='PlaneGeometry')cards++})
assert.equal(cards,24)
vm.runInContext(`
assert.equal(new Set(projects.map(p=>p[0])).size,24)
assert.equal($('h1').textContent,'Rainymine')
$('#all').onclick()
for(let i=0;i<24;i++){
 details(i)
 assert.ok(article.innerHTML.includes('ssboroo/'+projects[i][0]))
 $('#lang').onclick()
 assert.equal($('p').textContent,projects[i][2+en])
}
$('#next').onclick()
assert.equal(selected,0)
`,env)
console.log('24 project entries, language switching, navigation and Three.js scene graph passed')
