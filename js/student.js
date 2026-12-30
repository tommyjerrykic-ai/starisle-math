const student=(()=>{
 const form=document.querySelector('#signin'),status=document.createElement('button'),msg=document.querySelector('#loginMessage')
 let guest=false,current,queue=[],sending=false,launched=false,key='',expired=false
let rev=0,slot='',last='',pending='',busySave=null,timerSave,blocked=false
 const indicator=document.createElement('small')
 indicator.style.cssText='display:block;text-align:center;color:#fff3c4'
 async function loadCloud(user){
  const local='starseed1:'+user.id
  slot=local+':cloud'
  const result=await isleApi('loadsave',{token:user.token})
  if(!Number.isInteger(result.rev))throw Error('無法讀取雲端進度，請稍後再試')
  rev=result.rev
  const old=localStorage.getItem(local)
  const meta=JSON.parse(localStorage.getItem(slot)||'{}')
  if(old&&!meta.migrated)localStorage.setItem(local+':beforeCloud',old)
  let state=result.state
  if(meta.dirty&&meta.rev===rev)state=meta.state
  else if(meta.dirty&&JSON.stringify(meta.state)!==JSON.stringify(state)){
    localStorage.setItem(slot+':backup:'+Date.now(),JSON.stringify(meta))
    alert('另一部裝置已更新進度。已備份本機未同步紀錄，現在使用雲端進度。')
  }
  if(state)localStorage.setItem(local,JSON.stringify(state))
  last=JSON.stringify(result.state)
  localStorage.setItem(slot,JSON.stringify({rev,migrated:true,...(state!==result.state?{dirty:true,state}:{})}))
  indicator.textContent='雲端進度已讀取'
 }
 function queueSave(state){
  if(guest||!slot)return
  const data=JSON.stringify(state)
  if(data===pending||(!pending&&data===last))return
  pending=data
  if(blocked){localStorage.setItem(slot+':conflict',data);return}
  localStorage.setItem(slot,JSON.stringify({migrated:true,rev,dirty:true,state}))
  indicator.textContent='進度待同步'
  clearTimeout(timerSave);timerSave=setTimeout(pushSave,700)
 }
 function pushSave(){
  if(busySave)return busySave
  if(!pending||blocked||!navigator.onLine||guest)return
  busySave=(async()=>{
   while(pending){
    const data=pending
    const res=await isleApi('putsave',{token:current.token,base:rev,state:JSON.parse(data)})
    if(res.conflict){
     blocked=true
     localStorage.setItem(slot+':conflict',pending)
     indicator.textContent='進度衝突，請重新登入'
     alert('另一部裝置已更新進度。這部裝置已停止上傳並保留備份，請重新載入遊戲。')
     return
    }
    if(!Number.isInteger(res.rev))throw Error()
    rev=res.rev;last=data
    if(pending===data)pending=''
    localStorage.setItem(slot,JSON.stringify({migrated:true,rev,...(pending?{dirty:true,state:JSON.parse(pending)}:{})}))
    indicator.textContent=pending?'進度待同步':'進度已同步'
   }
  })().catch(e=>{indicator.textContent=e.expired?'請重新登入以同步進度':'進度待同步，請保持連線'}).finally(()=>{busySave=null})
  return busySave
 }
 window.addEventListener('online',pushSave)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pushSave()})
 window.addEventListener('pagehide',pushSave)
 setInterval(pushSave,15000)

 function show(){
  status.textContent=guest?'':!current.token?'離線 · 待同步 '+queue.length+' 題 · 重新登入':expired?'登入已過期':queue.length?'待同步 '+queue.length+' 題':''
 }
 function persist(){
  try{localStorage.setItem(key,JSON.stringify(queue))}catch{status.textContent='無法暫存，請勿關閉'}
 }
 let draining
 function flush(){return draining??=sendQueue().finally(()=>{draining=null})}
 async function sendQueue(){
  if(!current?.token||navigator.onLine===false||sending||!queue.length||expired)return
  sending=true
  try{
   while(queue.length){
    const items=queue.slice(0,20)
    await isleApi('record',{items,token:current.token})
    queue.splice(0,items.length);persist();show()
   }
  }catch(e){
   if(e.expired){expired=true;forgetLogin(current.token);show()}
   else status.textContent='待同步 '+queue.length+' 題 · 點此重試'
  }finally{sending=false}
 }
 function track(e,v){
  if(!current||guest||e.lessonStep)return
  queue.push({event:crypto.randomUUID?.()||'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]%16;return (c==='x'?n:n%4+8).toString(16)}),qid:e.k+':'+e.id,answer:String(e.fill||e.type==='multi'?v:e.opts[v]),mode:e.retry?'錯題':s.match?'訓練師':e.escape?'逃走':'野生'})
  persist();show();flush()
 }
 async function leave(){
  if(queue.length&&!confirm('仍有答案待同步，下次在此裝置登入同一帳號時會再傳送。確定登出？'))return
  await pushSave();if(pending&&!confirm('進度尚未同步，只保留在此裝置。仍要登出嗎？'))return; if(!guest)forgetLogin(current.token)
  document.body.inert=true
  try{if(current.token&&navigator.onLine!==false)await isleApi('logout',{token:current.token})}catch{}finally{location.reload()}
 }
 const offline=document.querySelector('#offline'),submit=form.querySelector('[type=submit]')
 try{localStorage.removeItem('isle.personal.v1')}catch{}
 const quick=document.querySelector('#quick'),resume=document.querySelector('#resume'),forget=document.querySelector('#forget')
 const shortcut='isle.quick.v1',ttl=8*60*60*1000
 let timer
 function forgetLogin(token){
  try{
   if(token&&JSON.parse(localStorage.getItem(shortcut))?.token!==token)return
   localStorage.removeItem(shortcut)
  }catch{}
  clearTimeout(timer)
  if(!quick.hidden)msg.textContent='請重新輸入身份碼和考號'
  quick.hidden=true;form.classList.remove('resuming')
 }
 function recall(){
  try{
   const u=JSON.parse(localStorage.getItem(shortcut))
   if(u?.id&&u.token&&u.until>Date.now()&&u.until<=Date.now()+ttl)return u
  }catch{}
  forgetLogin()
 }
 function schedule(u){
  clearTimeout(timer)
  timer=setTimeout(()=>forgetLogin(u.token),Math.max(0,u.until-Date.now()))
 }
 function remember(user){
  forgetLogin()
  if(!user.token||!form.elements.remember.checked)return
  const u={id:user.id,name:user.name,token:user.token,until:Date.now()+ttl}
  try{localStorage.setItem(shortcut,JSON.stringify(u));schedule(u)}
  catch{alert('此裝置無法記住登入，本次仍可遊玩。')}
 }
 const recent=recall()
 if(recent){
  quick.hidden=false;form.classList.add('resuming')
  resume.textContent=(recent.name||'精靈使')+'，繼續遊戲 ›'
  msg.textContent='快捷登入至 '+new Date(recent.until).toLocaleTimeString('zh-Hant',{hour:'2-digit',minute:'2-digit'})
  schedule(recent)
 }
 forget.onclick=()=>{forgetLogin();form.reset();msg.textContent='請輸入身份碼和考號'}
 resume.onclick=async()=>{
  if(launched||submit.disabled)return
  const u=recall()
  if(!u||u.token!==recent.token){forget.onclick();return}
  submit.disabled=resume.disabled=offline.disabled=forget.disabled=true
  msg.textContent='正在恢復登入…'
  try{
   if(navigator.onLine===false)throw Object.assign(Error(),{offline:true})
   await isleApi('resume',{token:u.token})
   if(recall()?.token===u.token)return await launch(u)
   forget.onclick()
  }catch(e){
   if(e.expired)forgetLogin(u.token)
   msg.textContent=e.offline?'未能連線，請連線後再試或選擇離線訪客模式。':e.message
  }
  submit.disabled=resume.disabled=offline.disabled=forget.disabled=false
 }
 const gate=form.parentElement,viewport=window.visualViewport
 function fitLogin(){
  if(!viewport||viewport.scale!==1)return
  gate.style.height=viewport.height+'px'
  gate.style.top=viewport.offsetTop+'px'
  if(form.contains(document.activeElement)){
   const r=document.activeElement.getBoundingClientRect()
   if(r.bottom>viewport.offsetTop+viewport.height-8||r.top<viewport.offsetTop)document.activeElement.scrollIntoView({block:'center'})
  }
 }
 viewport?.addEventListener('resize',fitLogin)
 viewport?.addEventListener('scroll',fitLogin)
 fitLogin()
 async function launch(user){if(user.id!=='guest')await loadCloud(user)
   viewport?.removeEventListener('resize',fitLogin)
   viewport?.removeEventListener('scroll',fitLogin)
   current=user;guest=user.id==='guest'
   form.reset();launched=true;key='pending:'+current.id
   try{queue=JSON.parse(localStorage.getItem(key)||'[]');if(!Array.isArray(queue))queue=[]}catch{queue=[]}
   show();flush()
   form.parentElement.remove()
   const script=document.createElement('script');script.src='./js/game.js'
   script.onerror=()=>{msg.textContent='遊戲載入失敗，請重新整理';document.querySelector('#loadStatus').textContent=msg.textContent}
   document.body.append(script)

 }
 offline.onclick=()=>{if(!launched&&!submit.disabled)launch({id:'guest',name:'小旅人'})}
 form.onsubmit=async ev=>{
  ev.preventDefault();if(launched||submit.disabled)return
  submit.disabled=offline.disabled=true;msg.textContent='正在核對身份…'
  const login={exam:form.elements.exam.value.trim(),code:form.elements.code.value.trim()}
  try{
   if(navigator.onLine===false)throw Error('登入需要網絡，亦可選擇離線遊玩。')
   const user=await isleApi('login',login)
   remember(user)
   await launch(user)
  }catch(e){msg.textContent=e.message;submit.disabled=offline.disabled=false}
 }
 status.id='syncState'
 status.onclick=()=>{if(!guest)(expired||!current.token)?leave():flush()}
 window.addEventListener('online',flush);setInterval(flush,15000)
 addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
 let highs='',published='',pendingHighs
 function updateHighs(){
  if(!current||guest||!s.roster)return
  s.hallDevice??=crypto.randomUUID?.()||'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const n=crypto.getRandomValues(new Uint8Array(1))[0]%16;return (c==='x'?n:n%4+8).toString(16)})
  // One initial partner is gifted. Each subsequent successful catch adds one copy.
  const captures=Math.max(0,names.reduce((n,_,i)=>n+Number(s.bag[i]||0),0)-1)
  const next=JSON.stringify({device:s.hallDevice,captures,w2:s.w2||0,w3:s.w3||0,levels:names.map((_,i)=>s.bag[i]?s.roster[i]?.lv||1:0)})
  if(next!==highs){highs=next;publish()?.catch(()=>{})}
 }
 function publish(){
  if(!highs||guest||expired||!navigator.onLine)return
  if(pendingHighs)return pendingHighs
  if(published===highs)return
  pendingHighs=(async()=>{
   while(published!==highs){
    const snapshot=highs
    await isleApi('highs',{token:current.token,...JSON.parse(snapshot)})
    published=snapshot
   }
  })().finally(()=>{pendingHighs=null})
  return pendingHighs
 }
 async function champions(){
  await publish()
  await flush()
  if(expired)throw {expired:true}
  if(queue.length)throw Error('pending')
  return isleApi('champions',{token:current.token})
 }
 const retryHighs=()=>publish()?.catch(()=>{})
 window.addEventListener('online',retryHighs);setInterval(retryHighs,60000)
 return {queueSave,indicator,track,leave,status,updateHighs,champions,get guest(){return guest},get id(){return current.id},get name(){return current.name||'精靈使'}}
})()
if(location.protocol!=='file:'&&'serviceWorker' in navigator){
 const tip=document.querySelector('#ready')
 navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{tip.textContent='已備妥離線遊戲'}).catch(()=>{tip.textContent='未能備妥離線素材，請連線後重試'})
}else document.querySelector('#ready').textContent=location.protocol==='file:'?'本機版可直接離線遊玩':'此瀏覽器不支援離線快取'
