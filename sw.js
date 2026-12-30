const files=["assets/questions/fig-9.jpeg","assets/trainers/kwok.webp","assets/audio/evolve.wav","assets/trainers/hero0.webp","assets/trainers/hero1.webp","assets/trainers/hero2.webp","assets/trainers/hero3.webp","assets/trainers/hero4.webp","assets/trainers/hero5.webp","assets/trainers/tsang.webp","assets/audio/giant.wav","assets/trainers/giant-school.webp","assets/trainers/giant-forest.webp","assets/trainers/chen.webp","assets/ui/gifts.webp","assets/trainers/luck.webp","assets/ui/honours.webp","css/landscape.css","index.html","css/access.css","css/game.css","js/audio.js","js/effects.js","js/game.js","js/portal.js","js/student.js","questions/bank.js","assets/audio/duel.mp3","assets/audio/forest.mp3","assets/audio/home.mp3","assets/audio/legend.mp3","assets/audio/school.mp3","assets/audio/wild.mp3","assets/pets/academy-1.webp","assets/pets/academy-2.webp","assets/pets/academy-3.webp","assets/pets/forest-1.webp","assets/pets/forest-2.webp","assets/pets/forest-3.webp","assets/pets/zodiac-0.webp","assets/pets/zodiac-1.webp","assets/pets/zodiac-2.webp","assets/questions/fig-1.webp","assets/questions/fig-2.webp","assets/questions/fig-3.webp","assets/questions/fig-4.webp","assets/questions/fig-5.webp","assets/questions/fig-6.webp","assets/questions/fig-7.webp","assets/trainers/academy-professor.webp","assets/trainers/academy.webp","assets/trainers/forest-professor.webp","assets/trainers/forest.webp","assets/trainers/revision.webp","assets/ui/academy.webp","assets/ui/actions.webp","assets/ui/award.webp","assets/ui/hud.webp","assets/ui/logo.webp","assets/maps/academy/battle.webp","assets/maps/academy/clinic.webp","assets/maps/academy/desks.webp","assets/maps/academy/hall.webp","assets/maps/academy/wall.webp","assets/maps/forest/battle.webp","assets/maps/forest/clinic.webp","assets/maps/forest/home.webp","assets/maps/forest/road.webp","assets/maps/forest/scenery.webp","assets/maps/forest/sign.webp"]
const prefix='isle:'+self.registration.scope+':',version=prefix+'v34'
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(version)
 await c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==version)await caches.delete(k)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const req=e.request,scope=self.registration.scope
 if(req.method!=='GET'||!req.url.startsWith(scope))return
 const file=req.url.slice(scope.length).split('?')[0]||'index.html'
 if(!files.includes(file))return
 e.respondWith((async()=>{
  const c=await caches.open(version),res=await c.match(new URL(file,scope).href)
  if(!res)return fetch(req)
  const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.get('Range')||'')
  if(!range)return res
  const data=await res.blob(),start=Number(range[1]),end=range[2]?Math.min(data.size-1,Number(range[2])):data.size-1
  if(start>end)return new Response(null,{status:416})
  return new Response(data.slice(start,end+1),{status:206,headers:{'Content-Type':data.type,'Accept-Ranges':'bytes','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+data.size}})
 })())
})