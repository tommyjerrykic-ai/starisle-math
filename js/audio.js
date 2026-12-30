// Music streams on demand. The first gesture unlocks playback on touch browsers.
const sound = (() => {
 const prefsKey='starisle-audio-v1'
 let levels={music:10,effects:30}
 try{
  const saved=JSON.parse(localStorage.getItem(prefsKey))
  if(saved?.music!==20||saved?.effects!==55||saved?.custom)for(const key of Object.keys(levels))if(Number.isFinite(saved?.[key]))levels[key]=Math.max(0,Math.min(100,saved[key]))
 }catch{}
 const path=name=>'assets/audio/'+name+(['giant','evolve'].includes(name)?'.wav':'.mp3')
 const contextType=window.AudioContext||window.webkitAudioContext
 let ctx,master,volume,player,source,current='',unlocked=false,fade=0,started=false
 const buffers=new Map(),active=new Set()
 let evolving=false
 function evolution(on){
  evolving=on
  sync()
 }
 function theme(){
  if(evolving)return 'evolve'
  if(phase==='home')return 'home'
  if(s.match&&!s.match.done)return 'duel'
  if(s.e&&isGiant(s.e.i)&&phase!=='result')return 'giant'
  if(s.e&&!s.e.retry&&!s.e.offers&&phase!=='result')return rankOf(s.e.i)===4?'legend':'wild'
  return s.area?'school':'forest'
 }
 function open(){
  if(typeof phase==='undefined')return
  if(!player){
   player=new Audio()
   player.loop=true;player.preload='none'
   player.addEventListener('error',()=>{started=false})
  }
  if(contextType&&!ctx){
   try{
    ctx=new contextType()
    master=ctx.createGain();master.connect(ctx.destination)
    volume=ctx.createGain();volume.connect(ctx.destination)
    if(location.protocol!=='file:'){source=ctx.createMediaElementSource(player);source.connect(volume)}
   }catch{}
  }
  if(ctx&&ctx.state!=='running')ctx.resume().catch(()=>{})
  unlocked=true
  if(!started)sync()
 }
 function setGain(x){
  if(source)volume.gain.value=x
  else if(player)player.volume=x
 }
 function sync(){
  if(!unlocked||document.hidden)return
  if(!levels.music){player.pause();started=false;return}
  const key=theme()
  if(started&&key===current)return
  current=key;player.loop=!evolving
  if(player.getAttribute('src')!==path(key))player.src=path(key)
  started=true
  setGain(0)
  const token=++fade
  player.play()?.then(()=>{
   const start=performance.now()
   function ramp(now){
    if(token!==fade)return
    const pct=Math.max(0,Math.min(1,(now-start)/550))
    setGain(pct*levels.music/100)
    if(pct<1)requestAnimationFrame(ramp)
   }
   requestAnimationFrame(ramp)
  }).catch(()=>{if(token===fade)started=false})
 }
 function effect(name,scale=1,pace=1){
  const foot=name==="floor"||name==="leaves"
  if(!unlocked||document.hidden||!levels.effects)return
  const level=Math.min(1,scale*levels.effects/100)
  if(ctx&&master&&sfxData[name]){
   try{
    if(!buffers.has(name)){
     const bytes=Uint8Array.from(atob(sfxData[name]),c=>c.charCodeAt(0))
     buffers.set(name,ctx.decodeAudioData(bytes.buffer))
    }
    const time=performance.now()
    buffers.get(name).then(b=>{
     if(foot&&(phase!=="walk"||cut||modal.innerHTML))return;
     if(document.hidden||!levels.effects||performance.now()-time>600)return
     const voice=ctx.createBufferSource(),gain=ctx.createGain()
     if(foot)voice.playbackRate.value=pace;voice.buffer=b;gain.gain.value=level
     voice.connect(gain);gain.connect(master);voice.start()
    }).catch(()=>{})
    return
   }catch{}
  }
  const a=new Audio('data:audio/'+(name==='leaves'?'wav':'mpeg')+';base64,'+sfxData[name])
  if(foot)a.playbackRate=pace;active.add(a);a.volume=level
  a.onended=a.onerror=()=>active.delete(a)
  a.play()?.catch(()=>active.delete(a))
 }
 function change(key,value){
  levels[key]=Math.max(0,Math.min(100,Number(value)))
  try{localStorage.setItem(prefsKey,JSON.stringify({...levels,custom:true}))}catch{}
  if(key==='music'){fade++;setGain(levels.music/100);sync()}
  if(key==='effects'&&master)master.gain.value=levels.effects?1:0
 }
 let lastPhase, lastEvent, cueIndex=0
 const throws=[[0,'throw'],[.65,'hit',.7],[1.8,'shake',.65],[2.12,'shake'],[2.72,'shake'],[3.32,'shake'],[3.92,'outcome']]
 const strikes=[[.16,'swing'],[.62,'impact']]
 function cues(t){
  if(lastPhase!==phase||lastEvent!==s.e){lastPhase=phase;lastEvent=s.e;cueIndex=0}
  const track=phase==='fly'?throws:strikes
  while(cueIndex<track.length&&track[cueIndex][0]<=t){
   let [at,name,gain]=track[cueIndex++]
   if(t-at>.28)continue
   if(name==='outcome')name=s.e.caught?'success':'pop'
   if(name==='impact')name=s.e.critical?'crit':'hit'
   effect(name,gain)
  }
 }
 function controls(){
  return '<div class="soundPanel">'+['music','effects'].map(k=>'<label>'+(k==='music'?'背景音樂':'遊戲音效')+'<input type="range" min="0" max="100" value="'+levels[k]+'" oninput="sound.change(\''+k+'\',this.value);this.nextElementSibling.textContent=this.value+\'%\'" onchange="sound.sample(\''+k+'\')"><output>'+levels[k]+'%</output></label>').join('')+'</div>'
 }
 function sample(key){if(key==='effects')effect('correct')}
 function pause(){
  fade++;started=false;player?.pause()
  for(const a of active)a.pause()
  active.clear()
  if(ctx?.state==='running')ctx.suspend().catch(()=>{})
 }
 for(const event of ['click','keydown','touchend'])document.addEventListener(event,open,true)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else if(unlocked)open()})
 window.addEventListener?.('pagehide',pause)
 window.addEventListener?.('pageshow',()=>{if(unlocked)open()})
 let stride=0,left=false
 function walk(dt){
  if(!dt||document.hidden)return
  stride-=dt
  if(stride>0)return
  left=!left
  stride+=left?.48:.52
  effect(s.area?'floor':'leaves',s.area?(left?.49:.41):(left?.64:.56),(left?.96:1.03)+.04*Math.random())
 }
 return {evolution,walk,cues,sync,effect,controls,change,sample}
})()

