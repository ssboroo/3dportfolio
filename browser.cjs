const {chromium}=require('playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
 for(const [width,height] of [[1440,900],[390,844]]){
 const p=await browser.newPage({viewport:{width,height}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto('http://127.0.0.1:8080')
 await p.waitForFunction(()=>document.querySelector('video').currentTime>0)
 if(width<500)await p.click('#skip')
 await p.waitForSelector('#launch',{state:'hidden',timeout:20000})
 assert.equal(await p.textContent('#percent'),'100%')
 assert.equal(await p.evaluate(()=>covers.filter(c=>c.dataset.original).length),24)
 assert.ok(await p.isVisible('#pause'))
 await p.screenshot({path:'home-'+width+'.png'})
 await p.click('#open')
 await p.waitForSelector('dialog[open]')
 assert.ok(await p.evaluate(()=>document.body.classList.contains('flying')))
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!document.body.classList.contains('flying'))
 await p.click('#all')
 assert.equal(await p.locator('section button').count(),24)
 await p.locator('section button').first().click()
 assert.equal(await p.locator('article a').count(),0)
 assert.deepEqual(errors,[])
 console.log('Passed',width)
 await p.close()
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
