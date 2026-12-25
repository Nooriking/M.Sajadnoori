const fs=require('node:fs'), path=require('node:path')
const {pathToFileURL}=require('node:url')
const {spawn}=require('node:child_process')
const assert=require('node:assert/strict')
const pages=[...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>https:\/\/nooriking.github.io\/M.Sajadnoori\/([^<]*)<\/loc>/g)]
for(const [,dir] of pages){
  const html=fs.readFileSync(dir+'index.html','utf8')
  assert.equal(html.match(/<h1\b/g)?.length,1)
  JSON.parse(html.match(/application\/ld\+json">([^<]+)/)[1])
  for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^(https:|tel:|mailto:)/.test(url))continue
    const [file,id]=url.split('#')
    const target=path.resolve(dir,decodeURIComponent(file||'index.html'))
    assert(fs.existsSync(target),target)
    if(id)assert(fs.readFileSync(target,'utf8').includes('id="'+id+'"'),url)
  }
}
console.log('Links and metadata OK:',pages.length)
if(!process.argv[2])process.exit()
const browser=spawn(process.argv[2],['--headless','--disable-background-networking','--no-first-run','--remote-debugging-pipe','--user-data-dir='+fs.mkdtempSync(path.join(require('node:os').tmpdir(),'sn-test-'))],{stdio:['ignore','ignore','ignore','pipe','pipe'],windowsHide:true})
let seq=0,buf='',sessionId
const pending=new Map()
browser.stdio[4].on('data',chunk=>{
  buf+=chunk
  while(buf.includes('\0')){
    const idx=buf.indexOf('\0')
    const msg=JSON.parse(buf.slice(0,idx))
    buf=buf.slice(idx+1)
    if(pending.has(msg.id))pending.get(msg.id)(msg.result)
  }
})
function send(method,params={}){
  return new Promise(resolve=>{
    pending.set(++seq,resolve)
    browser.stdio[3].write(JSON.stringify({id:seq,method,params,sessionId})+'\0')
  })
}
const timer=setTimeout(()=>{browser.kill();process.exit(1)},45000)
async function test(){
  const {targetId}=await send('Target.createTarget',{url:'about:blank'})
  sessionId=(await send('Target.attachToTarget',{targetId,flatten:true})).sessionId
  await send('Network.enable')
  await send('Network.setBlockedURLs',{urls:['https://*']})
  for(const width of [320,360,390,430,768,1280])for(const dir of ['','fa/']){
    await send('Emulation.setDeviceMetricsOverride',{width,height:width<500?Math.round(width*2.1):1000,deviceScaleFactor:0.75,mobile:width<960})
    await send('Page.navigate',{url:pathToFileURL(path.resolve(dir+'index.html')).href})
    await new Promise(r=>setTimeout(r,400))
    const result=await send('Runtime.evaluate',{awaitPromise:true,expression:`(async()=>{
      await document.fonts.ready
      if(document.documentElement.lang==='fa' && ![...document.fonts].some(f=>f.family==='Dana' && f.status==='loaded'))throw Error('Dana missing')
      const toggle=document.querySelector('.menu'),nav=document.querySelector('nav')
      if(innerWidth<=960){
        toggle.click()
        if(!nav.offsetHeight)throw Error('Menu closed')
        toggle.click()
        if(nav.offsetHeight)throw Error('Menu open')
      }
      const ok=[...document.querySelectorAll('[data-filter]')].every(b=>{
        b.click()
        const cards=[...document.querySelectorAll('.card:not([hidden])')]
        return cards.length && cards.every(c=>b.dataset.filter==='all'||c.dataset.type===b.dataset.filter)
      })
      document.querySelector('[data-filter]').click()
      document.documentElement.style.scrollBehavior='auto'
      const slides=document.querySelector('.slides')
      slides.style.scrollBehavior='auto'
      document.querySelector('.controls button:last-child').click()
      if(Math.abs(Math.abs(slides.scrollLeft)-slides.clientWidth)>2)throw Error('Slider')
      document.querySelector('.controls button').click()
      if(Math.abs(slides.scrollLeft)>2)throw Error('Previous slide')
      return [document.documentElement.lang,document.documentElement.scrollWidth-document.documentElement.clientWidth,ok,document.images[0].naturalWidth]
    })()`,returnByValue:true})
    if(result.exceptionDetails)throw Error(result.exceptionDetails.exception?.description||JSON.stringify(result.exceptionDetails))
    console.log(width,result.result.value)
    if(process.argv[3])for(const id of ['home','work','notes']){
      await send('Runtime.evaluate',{expression:'document.getElementById('+JSON.stringify(id)+').scrollIntoView()'})
      const image=await send('Page.captureScreenshot')
      fs.writeFileSync(path.join(process.argv[3],result.result.value[0]+width+id+'.png'),Buffer.from(image.data,'base64'))
    }
    assert.deepEqual(result.result.value,[dir?'fa':'en',0,true,1083])
  }
}
test().finally(()=>{clearTimeout(timer);browser.kill()})
