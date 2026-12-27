'use strict'
const prefix='living-aquarium-'+new URL(self.registration.scope).pathname+'-'
const current=prefix+'v1.7-337cf0c668'
const assets=["./app.js", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/mask-192.png", "./icons/mask-512.png", "./icons/touch.png", "./index.html", "./manifest.webmanifest", "./media/plip.mp3", "./media/reef0.webp", "./media/reef1.webp", "./media/reef10.webp", "./media/reef11.webp", "./media/reef12.webp", "./media/reef13.webp", "./media/reef14.webp", "./media/reef15.webp", "./media/reef16.webp", "./media/reef17.webp", "./media/reef18.webp", "./media/reef19.webp", "./media/reef2.webp", "./media/reef3.webp", "./media/reef4.webp", "./media/reef5.webp", "./media/reef6.webp", "./media/reef7.webp", "./media/reef8.webp", "./media/reef9.webp", "./media/sea.mp3", "./media/thumb0.webp", "./media/thumb1.webp", "./media/thumb10.webp", "./media/thumb11.webp", "./media/thumb12.webp", "./media/thumb13.webp", "./media/thumb14.webp", "./media/thumb15.webp", "./media/thumb16.webp", "./media/thumb17.webp", "./media/thumb18.webp", "./media/thumb19.webp", "./media/thumb2.webp", "./media/thumb3.webp", "./media/thumb4.webp", "./media/thumb5.webp", "./media/thumb6.webp", "./media/thumb7.webp", "./media/thumb8.webp", "./media/thumb9.webp", "./register.js", "./style.css"]
const base=new URL('./index.html',self.registration.scope).href
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(current)
 await store.addAll(assets.map(p=>new Request(new URL(p,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 const keys=await caches.keys()
 await Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==current).map(k=>caches.delete(k)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 const url=new URL(req.url),page=req.mode==='navigate'
 if(!page&&!assets.some(p=>new URL(p,self.registration.scope).pathname===url.pathname))return
 event.respondWith((async()=>{
  const cache=await caches.open(current)
  const key=page?base:new URL(url.pathname,url.origin).href
  const controller=new AbortController()
  const timer=setTimeout(()=>controller.abort(),page?1500:1800)
  try{
    const live=await fetch(req,{signal:controller.signal,cache:'no-cache'})
    if(!live.ok)return (await cache.match(key))||live
    if(!live.redirected&&(!page||live.headers.get('content-type')?.includes('text/html'))){
      try{await cache.put(key,live.clone())}catch{}
    }
    return live
  }catch{
    const saved=await cache.match(key)
    return saved||Response.error()
  }finally{clearTimeout(timer)}
 })())
})
