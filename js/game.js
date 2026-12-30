
const brandURL=document.getElementById("brand").src
let $=s=>document.querySelector(s),cv=$('canvas'),c=cv.getContext('2d'),ui=$('main'),modal=$('#veil'),key='starseed1:'+student.id,pick=a=>a[Math.floor(Math.random()*a.length)],rand=n=>1+Math.floor(Math.random()*n),btn=(label,action,cls='')=>'<button class="'+cls+'" onclick="'+action+'">'+label+'</button>',math=s=>'<div class="math">'+s+'</div>',areas=['晨光森林','星光學廊'],topics=paperTitles,rarity=['普通','優秀','稀有','史詩','傳說'],names='芽芽犬 花瓣兔 月雲貓 冰拳熊 青藤鹿 焰羽隼 蘋果豚 泡泡螈 浪尖企鵝 星尾蜂 墨墨鼠 橡皮兔 紙翼雀 書殼龜 粉筆貓 算珠松鼠 尺尺企鵝 星圖狐 智慧梟 幾何龍'.split(' '),hues=[171,345,195,35,103,38,8,210,293,328,12,356,192,166,220,41,10,49,15,89,29,24,54,202,237,271,220,164,265,46]
names.push(...["菇菇豬","蜜角羊","蓮心蛇","星鬃駒","焰牙虎","筆角牛","叮噹雞","揮毫猴","夜讀蝠","羅盤狼"])
let s={bag:{},buddy:0,area:0,total:0,ok:0,topics:[0,1,2,3,4],recent:[],mode:0,e:null},phase='home',clock=0,dist=0,begin=0,typed='',W,H,U,prev=0
try{Object.assign(s,JSON.parse(localStorage.getItem(key)))}catch{}
function save(){try{student.updateHighs?.()}catch{}try{localStorage.setItem(key,JSON.stringify(s));student.queueSave(s)}catch{$('#warn').textContent='未能儲存進度，請在一般瀏覽器中開啟。'}}
function size(){W=innerWidth;H=innerHeight;U=Math.min(W,H);let d=Math.min(devicePixelRatio,1.6);cv.width=W*d;cv.height=H*d;c.setTransform(d,0,0,d,0,0)}onresize=size;size()
function oval(x,y,w,h,f,rot=0,line=''){c.beginPath();c.ellipse(x,y,w,h,rot,0,7);c.fillStyle=f;c.fill();if(line){c.strokeStyle=line;c.stroke()}}
function path(d,f,l){let p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(l){c.strokeStyle=l;c.stroke(p)}}
function grad(y,z,...a){let g=c.createLinearGradient(0,y,0,z);a.forEach((f,i)=>g.addColorStop(i/(a.length-1),f));return g}
const plates=[null,"assets/maps/forest/battle.webp","assets/pets/forest-1.webp","assets/maps/forest/scenery.webp","assets/maps/forest/road.webp","assets/pets/forest-2.webp","assets/pets/forest-3.webp"].map(b=>{if(!b)return document.getElementById('wood');let im=new Image;im.src=b;return im})
const [cottage,professor]=["assets/maps/forest/clinic.webp","assets/trainers/forest-professor.webp"].map(b=>{let im=new Image;im.src=b;return im})
const frames=[[0,0,390,367],[397,17,390,355],[788,0,439,384],[1228,0,358,385],[1623,0,335,385],[0,395,405,384],[389,424,399,326],[788,395,407,361],[1194,425,410,321],[1605,396,378,356]]
const campusFrames=[[[8,5,368,358],[415,42,377,333],[798,11,383,366],[1195,66,385,296],[1607,16,370,356],[2,391,396,373],[409,415,374,344],[783,396,401,372],[1189,409,390,351],[1590,413,393,357]],[[7,1,375,367],[417,18,397,351],[814,2,360,371],[1173,34,399,331],[1590,13,384,363],[0,395,392,374],[393,395,399,371],[792,392,391,389],[1183,394,389,362],[1577,405,406,366]],[[0,0,406,377],[406,0,398,377],[783,0,412,377],[1179,7,414,368],[1593,0,390,377],[0,383,401,399],[401,383,386,401],[787,383,404,402],[1191,383,392,397],[1583,383,400,406]]];frames.push(...campusFrames[0])
const zodiac=[0,1,2].map(k=>{const img=new Image();img.src='assets/pets/zodiac-'+k+'.webp';return img})
const cutsZ=[[[0,397,786,1169,1577,1983],[0,400,760,1178,1583,1983]],[[0,395,780,1164,1580,1983],[0,406,747,1178,1582,1983]],[[0,400,777,1165,1566,1983],[0,390,745,1167,1584,1983]]]
function zodiacFrame(i,lv){
 const row=+(i>=25),k=i%5,x=cutsZ[lv][row],y=[389,378,375][lv]
 return [x[k],row?y:0,x[k+1]-x[k],row?793-y:y]
}
const motions=[0,1,5,3,2,4,8,7,9,5,6,1,7,4,0,3,9,2,5,8]
const reactions=[0,1,5,6,2,9,8,7,4,3,6,1,7,4,2,3,9,0,5,8]

const campusArt=["assets/pets/academy-1.webp","assets/pets/academy-2.webp","assets/pets/academy-3.webp","assets/trainers/academy-professor.webp"].map(url=>{const im=new Image();im.src=url;return im}),lecturer=campusArt.pop()

let royalSheet
function schoolSheet(lv){
 if(lv!==2||location.protocol==='file:')return campusArt[lv]
 if(!royalSheet){
  const im=campusArt[2],tile=document.createElement('canvas')
  tile.width=im.width;tile.height=im.height
  const g=tile.getContext('2d')
  g.drawImage(im,0,0)
  const pixels=g.getImageData(0,0,tile.width,tile.height)
  for(let j=3;j<pixels.data.length;j+=4)pixels.data[j]=Math.max(0,(pixels.data[j]-95)*255/160)
  g.putImageData(pixels,0,0);royalSheet=tile
 }
 return royalSheet
}

const giants=['森嶽巨靈','星律魔典']
const isGiant=i=>i===30||i===31
const giantArt=['forest','school'].map(k=>{
 const img=new Image()
 img.src='assets/trainers/giant-'+k+'.webp'
 return img
})
function giantStats(i,lv){
 const n=lv-1,stone=i===30
 return {lv,form:0,max:(stone?350:300)+n*(stone?15:13),atk:(stone?35:40)+Math.round(n*1.8),def:(stone?17:12)+n}
}
function drawGiant(i,x,y,r,t){
 const floating=i===31&&!reduceMotion.matches
 c.save()
 c.translate(x,y-(floating?.045*r*Math.sin(2.7*t):0))
 const d=r*1.72
 if(i===30)c.scale(-1,1)
 c.drawImage(giantArt[i-30],-d/2,-d/2,d,d)
 c.restore()
}
// The forest guardian lands in falling leaves. The codex gathers loose pages into orbit.
function giantArrival(i,p,intro=false){
 const book=i===31,still=reduceMotion.matches
 const u=still?1:ease(unit(p/.64)),x=W*.5,r=Math.min(W*.34,U*(intro?.37:.275))
 const ground=H*(intro?.755:.735),y=ground-r*.8
 const glow=book?'#78faff':'#ffd46c'
 c.save()
 if(intro){
  c.globalAlpha=unit(Math.min(p,1-p)*6)
  cutArt(book?schoolArena:plates[1],1+.07*u)
  c.fillStyle=book?'#100938a8':'#08261d99';c.fillRect(0,0,W,H)
 }
 const impact=unit((p-.48)/.43)
 if(!book&&!still)c.translate(0,Math.sin(impact*28)*(1-impact)*U*.013)
 const ring=r*(.45+.66*u)
 c.save();c.translate(x,ground);c.scale(1,.21)
 c.strokeStyle=glow;c.shadowColor=glow;c.shadowBlur=14;c.lineWidth=U*.006
 c.beginPath();c.arc(0,0,ring,0,2*pi);c.stroke()
 if(book){
  c.rotate(p*3)
  for(let j=0;j<2;j++){c.rotate(pi/4);c.strokeRect(-ring*.7,-ring*.7,ring*1.4,ring*1.4)}
 }
 c.restore()
 const drop=still?0:1-unit(p/.48)
 c.save();c.globalAlpha*=unit(p*6)
 drawGiant(i,x,y+(book?(1-u)*r*.55:-drop*drop*H),r*(book?.22+.78*u:.87+.13*u),clock)
 c.restore()
 if(!still)for(let j=0;j<32;j++){
  const a=j*2.39+p*(book?5:1),k=(j*.317+p)%1
  c.save()
  if(book){
   c.translate(x+Math.cos(a)*r*(1.7-.81*u),ground-k*r*2)
   c.rotate(a);c.fillStyle=j%2?'#fff5d4':'#98eaff';c.fillRect(-r*.042,-r*.06,r*.084,r*.12)
  }else{
   c.translate(x+r*Math.cos(a)*1.35,ground-r*2*(1-k))
   c.rotate(a*3);oval(0,0,r*.062,r*.023,j%2?'#ff9c33':'#ffe988')
  }
  c.restore()
 }
 if(intro){
  const size=U*.06
  c.fillStyle=grad(H*.78,H,'#06092100','#090f26ee','#060a16')
  c.fillRect(0,H*.76,W,H*.24)
  caption('✦   巨 靈 級   ✦',x,H*.824,size*.56,glow)
  caption(giants[i-30],x,H*.9,size,'#fff5ce')
 }
 c.restore()
}

function pet(i,x,y,r,flip=false,t=0,look='owned',wildForm=0){
 if(isGiant(i))return drawGiant(i,x,y,r,t)
 const lv=look==='owned'?stage(i):wildForm,skin=look==='owned'?s.roster?.[i]?.skin:look
 const row=+(i>=5),col=i%5
 const xs=lv===1?(row?[0,381,773,1214,1580,1983]:[0,390,780,1188,1616,1983]):(row?[0,394,787,1207,1585,1983]:[0,395,773,1188,1584,1983])
 const armor=i===3&&lv===1
 const [sx,sy,w,h]=i>=20?zodiacFrame(i,lv):i>=10?campusFrames[lv][i-10]:armor?[1218,12,378,365]:lv?[xs[col],row?390:0,xs[col+1]-xs[col],row?398:388]:frames[i],d=r*1.68/Math.max(w,h)*(armor&&c.canvas===cv?1.08:1)
 let lift=0,tilt=0
 if(t){
  const beat=t*[4,2.5,3,2,2.4,5,1.5,3,4,7][i<10?i:motions[i-10]]
  lift=([.034,.02,.029,.01,.016,.068,.006,.046,.008,.06][i<10?i:motions[i-10]])*(1+Math.sin(beat))
  tilt=[.022,.016,.03,.012,.01,.064,.008,.073,.035,.082][i<10?i:motions[i-10]]*Math.cos(beat)
 }
 c.save();c.translate(x,y+r*(.72-lift));c.scale(flip?-1:1,1);c.rotate(tilt)
 if(skin==='aurora'){
 for(let j=0;j<6;j++){let a=j*1.047+t*.65;c.save();c.translate(r*.79*Math.cos(a),r*(.69*Math.sin(a)-.75));let k=r*(.7+.22*Math.sin(t*6+j))/150;c.scale(k,k);path('M0 -21L5 -5L18 0L5 5L0 21L-5 5L-18 0L-5 -5Z','#87fffb','#fff');c.restore()}
 c.filter='hue-rotate(255deg) saturate(1.4)'
 }
 c.scale(d,d);c.translate(-w/2-sx,-h-sy)
 if(i>=20){
  if(lv===1&&i>=25&&i<=28){
   const bounds=[0, [406,392,406,501,381,677,381,793], [747,390,747,793], [1178,390,1178,499,1146,573,1146,793],1582]
   const edge=b=>typeof b==='number'?[[b,378],[b,793]]:[[b[0],378],...Array.from({length:b.length/2},(_,j)=>b.slice(2*j,2*j+2))]
   c.beginPath();for(const p of [...edge(bounds[col]),...edge(bounds[col+1]).reverse()])c.lineTo(...p);c.closePath();c.clip()
   c.drawImage(zodiac[lv],0,0)
  }else c.drawImage(zodiac[lv],sx,sy,w,h,sx,sy,w,h)
  c.restore();return
 }
 if(i>=10){
  if(lv===2&&i>=11&&i<=13){
   const mask=['M406 0H788L807 173L797 241L779 305V380H406Z','M792 0H1199L1193 135L1175 210V380H780L784 295L800 238L807 180Z','M1198 0H1594V380H1177V201L1196 132Z']
   c.clip(new Path2D(mask[i-11]))
  }
  c.drawImage(schoolSheet(lv),sx,sy,w,h,sx,sy,w,h);c.restore();return
 }

 if(lv){c.drawImage(plates[4+lv],sx,sy,w,h,sx,sy,w,h);c.restore();return}
 if(i===5)c.clip(new Path2D('M0 395H405V578L355 630V779H0Z'))
 if(i===6)c.clip(new Path2D('M416 424H788V750H389V601L416 563Z'))
 c.drawImage(plates[2],sx,sy,w,h,sx,sy,w,h);c.restore()
}
let sightStats=null
function levelRange(){
 const lead=profile(s.buddy).lv,peak=Math.max(lead,...owned().map(i=>profile(i).lv))
 const ref=Math.min(lead+Math.ceil(lead*.12),Math.round(.7*lead+.3*peak))
 const points=[[1,1,2],[5,2,6],[10,5,12],[15,9,17],[20,13,23],[25,17,28],[30,21,34],[40,29,45],[50,37,56]]
 let k=1
 while(k<points.length-1&&ref>points[k][0])k++
 const a=points[k-1],b=points[k]
 return [1,2].map(j=>Math.round(a[j]+(b[j]-a[j])*(ref-a[0])/(b[0]-a[0])))
}
function wildStats(i,lv,form){
 if(isGiant(i))return giantStats(i,lv)
 const [hp,atk,def]=stats[i],n=lv-1
 return {lv,form,max:hp+growth(i,5*n)+form*12,atk:atk+growth(i,1.8*n)+form*3,def:def+growth(i,n)+form*2}
}
function rollWild(i){
 const [low,high]=levelRange(),lv=low+rand(high-low+1)-1,r=rand(100)
 return wildStats(i,lv,lv>=25?(r<=65?2:r<=90?1:0):lv>=10&&r<=70?1:0)
}
function wildName(e){return isGiant(e.i)?giants[e.i-30]: forms[e.i][e.wild.form-1]||names[e.i]}
const gifts=[
 ['力量','攻擊力提升 30%'],
 ['幸運','捕捉率增加 20 個百分點'],
 ['智慧','戰鬥經驗增加 50%'],
 ['生命','戰鬥答對回復 10% 最大血量'],
 ['暴擊','暴擊率增加 20 個百分點'],
 ['奇遇','史詩及傳說出現率翻倍']
]
const blessed=id=>s.blessings?.[id]>0
const boostXP=n=>blessed(2)?Math.round(n*1.5):n
const boostAtk=n=>blessed(0)?Math.round(n*1.3):n
const allyCrit=i=>critRates[i]+(blessed(4)?20:0)
function giftIcon(id){
 return '<i class="giftIcon" aria-hidden="true" style="background-position:'+id%3*50+'% '+(id<3?0:100)+'%"></i>'
}
function giftRack(){
 const ids=gifts.map((_,i)=>i).filter(blessed)
 if(!ids.length)return ''
 return '<div class="giftRack">'+ids.map(i=>'<button aria-label="'+gifts[i][0]+'祝福，剩餘 '+s.blessings[i]+' 場" onclick="giftInfo('+i+')">'+giftIcon(i)+'<b>'+s.blessings[i]+'</b></button>').join('')+'</div>'
}
function giftInfo(i){
 modal.innerHTML='<section class="giftInfo" role="dialog">'+giftIcon(i)+'<h2>'+gifts[i][0]+'祝福</h2><p>'+gifts[i][1]+'</p><p>剩餘 '+s.blessings[i]+' 場戰鬥</p>'+btn('知道了','closePanel()','sun')+'</section>'
}
const fairyId = e => e.fairy===12 ? 12 : 11
const giftDuration = e => fairyId(e)===12 ? 5 : 2
function fairyQuiz(fairy=11){
 const pool=gifts.map((_,i)=>i),offers=[]
 while(offers.length<3)offers.push(pool.splice(rand(pool.length)-1,1)[0])
 s.e={...question(),offers,fairy,ally:s.buddy,area:s.area,i:s.buddy,mine:profile(s.buddy).hp}
 typed='';phase='ask';save();render()
}
function claimGift(i){
 const e=s.e
 if(phase!=='review'||!e?.good||!e.offers?.includes(i))return
 s.blessings??={}
 s.blessings[i]=giftDuration(e)
 sound.effect('success')
 next()
}
function fairyChoice(e){
 return '<section class="giftChoice"><div class="giftTitle">'+coachArt(fairyId(e))+'<div><h2>答對了！選一份'+(fairyId(e)===12?'陳sir':'芽米')+'的祝福</h2><small>持續 '+giftDuration(e)+' 場戰鬥，重選同款會重設場數。</small></div></div><div class="giftList">'+e.offers.map(i=>btn(giftIcon(i)+'<strong>'+gifts[i][0]+'祝福</strong><span>'+gifts[i][1]+'</span>','claimGift('+i+')')).join('')+'</div></section>'
}
function spendGifts(){
 if(!s.blessings)return
 for(const i of Object.keys(s.blessings))if(--s.blessings[i]<=0)delete s.blessings[i]
}
function battleXP(e){
 const w=e.wild
 if(isGiant(e.i))return boostXP(3*(40+2*(w.lv-1)))
 return boostXP(Math.round(40+5*Math.floor(e.i/6)+(w.lv-1)*2+15*w.form))
}
function chance(e=s.e){
 if(isGiant(e.i))return 0
 if(e.lessonStep===2)return 100
 const w=e.wild,ratio=e.hp/w.max
 const difficulty=Math.min(17,(w.lv-1)*.36)+5*w.form
 return Math.min(100,Math.max(5,Math.round(108-80*ratio-difficulty*(.68+.32*ratio)))+(blessed(1)?20:0))
}
function hit(from,to,enemy=false){
 const w=s.e.wild
 return Math.max(1,enemy?w.atk-power(to)[2]:boostAtk(power(from)[1])-w.def)
}
let sight=null,cut=null
const [schoolHall,schoolArena,schoolWall,infirmaryArt]=["assets/maps/academy/hall.webp","assets/maps/academy/battle.webp","assets/maps/academy/wall.webp","assets/maps/academy/clinic.webp"].map(b=>{const im=new Image();im.src=b;return im})
function destinations(){
 if(cut||!['pause','walk'].includes(phase))return
 const cards=areas.map((name,i)=>{
  const here=i===s.area,ids=regional[i],caught=ids.filter(id=>s.bag[id]>0).length
  const status=here?'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M12 23S3 14 3 9a9 9 0 1118 0c0 5-9 14-9 14M12 5a4 4 0 100 8 4 4 0 000-8"/></svg>目前位置':'前往探索　›'
  return btn('<div class="vista"><img alt="" src="'+(i?schoolHall:plates[0]).src+'">'+portrait(i?12:0,true,'ambassador')+
   '<strong>'+name+'</strong></div><div class="routeFoot"><div>圖鑑　'+caught+' / '+ids.length+'<div class="routeMeter"><i style="width:'+100*caught/ids.length+'%"></i></div></div><b>'+status+'</b></div>',
   'travel('+i+')','route'+(here?' here':''))
 }).join('')
 modal.innerHTML='<section class="atlas" role="dialog" aria-label="選擇探索地點"><header><h2>選擇探索地點</h2><button aria-label="關閉地點選單" onclick="closePanel()">×</button></header><div class="journeys">'+cards+'</div>'+
  btn('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M2 11 12 2l10 9h-3v10h-5v-7h-4v7H5V11Z"/></svg>返回主畫面','goHome()','atlasHome')+'</section>'
}
function travel(to){
 if(cut||![0,1].includes(to)||!['walk','pause'].includes(phase))return
 if(to===s.area)return closePanel()
 modal.innerHTML='';ui.style.opacity=''
 transition(()=>{
  s.area=to;steps=trail=0;sight=null;sightStats=null;tutor=false;visitorId=null
  phase='pause';chooseLive();save();render()
 },to)
}
function academyCut(p){
 const k=ease(unit(Math.min(p,1-p)*2.35))
 const edge=(1-k)*W*.52
 for(let side of [-1,1]){
  c.save()
  c.translate(side*edge,0)
  let x=side<0?0:W/2
  c.drawImage(schoolWall,60,0,406,schoolWall.height,x,0,W*.5+1,H)
  c.fillStyle=grad(0,H,'#25163566','#10727619','#1c123766')
  c.fillRect(x,0,W/2+1,H)
  c.fillStyle='#fbe2a0';c.fillRect(W/2-2,0,4,H)
  c.restore()
 }
 if(k>.78){
  c.save();c.globalAlpha=unit((k-.78)/.22)
  radiance(W*.5,H*.52,U*.25,'#ffda64')
  shimmer(W*.5,H*.52,U*.14,'#fff9c9');c.restore()
 }
}
const touchHall=matchMedia('(any-pointer: coarse)')
let stillHall,stillKey
function schoolWalk(){
 if(phase==='walk'){stillHall=null;return paintHall()}
 const key=[cv.width,cv.height,steps,trail,sight].join(':')
 if(!stillHall||stillKey!==key){
  stillHall=document.createElement('canvas');stillKey=key
  stillHall.width=cv.width;stillHall.height=cv.height
  const mainContext=c
  try{c=stillHall.getContext('2d');c.setTransform(cv.width/W,0,0,cv.height/H,0,0);paintHall()}
  finally{c=mainContext}
 }
 c.drawImage(stillHall,0,0,W,H)
}
// Render both perspective walls and the distant hall in one GPU pass.
// Keep a separate context so battle sprites and transitions can use the same 2D canvas.
let hallGPU
function createHallGPU(){
 const surface=document.createElement('canvas')
 const gl=surface.getContext('webgl',{alpha:false,depth:false,stencil:false,antialias:false})
 if(!gl)return null
 surface.addEventListener('webglcontextlost',e=>{e.preventDefault();hallGPU=null;stillHall=null})
 surface.addEventListener('webglcontextrestored',()=>{hallGPU=undefined;stillHall=null})
 const program=gl.createProgram()
 function attach(type,source){
  const shader=gl.createShader(type)
  gl.shaderSource(shader,source);gl.compileShader(shader)
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(shader))
  gl.attachShader(program,shader);gl.deleteShader(shader)
 }
 attach(gl.VERTEX_SHADER,`
 attribute vec2 pos;
 varying highp vec2 uv;
 void main(){
  gl_Position=vec4(pos,0.,1.);
  uv=vec2(.5+.5*pos.x,.5-.5*pos.y);
 }`)
 attach(gl.FRAGMENT_SHADER,`
 precision highp float;
 varying vec2 uv;
 uniform sampler2D hall,wall;
 uniform float travel,edge;
 void main(){
  float a=abs(uv.x-.5);
  float top=.475-1.22*a;
  float base=.502+1.115*a;
  float y=(uv.y-top)/(base-top);
  float u=travel+.12685/max(a,.085)+(uv.x>.5?.71:.98);
  vec3 bg=texture2D(hall,uv).rgb;
  vec3 side=texture2D(wall,vec2(fract(u),y)).rgb;
  float visible=smoothstep(.085,.108,a)*smoothstep(top-edge,top,uv.y)*(1.-smoothstep(base,base+edge,uv.y));
  vec3 color=mix(bg,side,visible);
  float t=clamp((a-.085)/.415,0.,1.);
  float shade=mix(0.,.22,min(t*5.,1.))+.247*max(0.,(t-.2)/.8);
  float foot=smoothstep(base-edge,base,uv.y)*(1.-smoothstep(base+.022*t,base+.022*t+edge,uv.y));
  gl_FragColor=vec4(mix(color,vec3(.188,.075,.024),shade*foot),1.);
 }`)
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer())
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW)
 const pos=gl.getAttribLocation(program,'pos')
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0)
 for(const [i,img,name] of [[0,schoolHall,'hall'],[1,schoolWall,'wall']]){
  gl.activeTexture(gl.TEXTURE0+i)
  gl.bindTexture(gl.TEXTURE_2D,gl.createTexture())
  for(const param of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,param,gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img)
  gl.uniform1i(gl.getUniformLocation(program,name),i)
 }
 if(gl.getError()!==gl.NO_ERROR)return null
 const travel=gl.getUniformLocation(program,'travel'),edge=gl.getUniformLocation(program,'edge')
 return d=>{
  if(gl.isContextLost())return false
  if(surface.width!==cv.width||surface.height!==cv.height){
   surface.width=cv.width;surface.height=cv.height
   gl.viewport(0,0,surface.width,surface.height)
   gl.uniform1f(edge,1/surface.height)
  }
  gl.uniform1f(travel,(d*.43)%1)
  gl.drawArrays(gl.TRIANGLES,0,3)
  c.drawImage(surface,0,0,W,H)
  return true
 }
}
function gpuHall(d){
 if(!schoolHall.naturalWidth||!schoolWall.naturalWidth)return false
 try{
  if(hallGPU===undefined)hallGPU=createHallGPU()
  return hallGPU&&hallGPU(d)
 }catch(err){hallGPU=null;console.warn('Using Canvas hall',err);return false}
}
function paintHall(){
 if(sight===-1)return schoolCare(unit((trail-2)/4))
 const h=H*.475,mid=W*.5,d=steps*.29
 const seam=a=>H*(.502+1.115*a),far=.085
 if(!gpuHall(d))canvasHall(h,mid,d,seam,far)
 c.save()
 c.beginPath();c.moveTo(mid-W*far,seam(far));c.lineTo(mid+W*far,seam(far));c.lineTo(W,seam(.5));c.lineTo(W,H);c.lineTo(0,H);c.lineTo(0,seam(.5));c.closePath();c.clip()
 for(let j=Math.floor(d*4)+1;j<=Math.floor(d*4)+12;j++){
  const z=j/4-d,dy=H*.242/z,y=h+dy
  if(y>H||y<H*.57)continue
  c.globalAlpha=unit((y/H-.57)*8)
  c.fillStyle='#722f172f';c.fillRect(0,y,W,Math.max(1,dy*.006))
  c.fillStyle='#fff1b16b';c.fillRect(0,y+dy*.006,W,dy*.005)
  if(j%3===1){
   c.fillStyle='#fff6b835';c.beginPath();c.moveTo(0,y);c.lineTo(mid+dy*.48,y);c.lineTo(mid+dy*.42,y+dy*.112);c.lineTo(0,y+dy*.112);c.fill()
  }
 }
 c.restore()

}
function canvasHall(h,mid,d,seam,far){
 c.drawImage(schoolHall,0,0,W,H)
 // Keep wider touch-screen strips aligned to canvas pixels.
 const stripPixels=touchHall.matches?Math.max(2,Math.ceil(cv.width/600)):Math.max(1,Math.round(cv.width/1280))
 const pixel=W/cv.width,stride=pixel*stripPixels
 const start=Math.floor(cv.width*far)*pixel
 for(const side of [-1,1]){
  c.save();c.translate(mid,0);c.scale(side,1)
  for(let px=start;px<mid;px+=stride){
   const a=(px+stride*.5)/W,z=.295/a
   const off=(d+z)*.43+(side>0?.71:.98)
   const tex=schoolWall.width
   const span=Math.min(50,tex*.43*.295*stride/(W*a*a)),sx=(off%1)*tex
   const top=h-a*H*1.22,bottom=seam((px+stride)/W)
   c.globalAlpha=ease(unit((a-far)/.023))
   c.drawImage(schoolWall,Math.max(0,Math.min(tex-span,sx-span/2)),0,span,schoolWall.height,px,top,stride+pixel*.62,bottom-top+1)
  }
  c.globalAlpha=1
  const fade=c.createLinearGradient(W*far,0,mid,0)
  fade.addColorStop(0,'#30130600');fade.addColorStop(.2,'#30130638');fade.addColorStop(1,'#30130677')
  c.fillStyle=fade;c.beginPath();c.moveTo(W*far,seam(far));c.lineTo(mid,seam(.5));c.lineTo(mid,seam(.5)+H*.022);c.closePath();c.fill()
  c.restore()
 }
}
const careWalls=new Map()
function markedWall(side){
 if(careWalls.has(side))return careWalls.get(side)
 const wall=document.createElement('canvas')
 wall.width=schoolWall.width;wall.height=schoolWall.height
 const g=wall.getContext('2d')
 g.drawImage(schoolWall,0,0)
 g.translate(wall.width*.139,0);g.scale(-side,1)
 const enamel=g.createLinearGradient(0,75,0,162)
 enamel.addColorStop(0,'#268d80');enamel.addColorStop(1,'#053532')
 g.shadowColor='#180d04';g.shadowBlur=10;g.shadowOffsetY=6
 g.beginPath();g.roundRect(-142,78,284,82,19);g.fillStyle=enamel;g.fill()
 g.shadowBlur=g.shadowOffsetY=0
 g.lineWidth=5;g.strokeStyle='#dba351';g.stroke()
 g.beginPath();g.roundRect(-135,85,270,68,13);g.lineWidth=2;g.strokeStyle='#fff1aa';g.stroke()
 g.textAlign='center';g.textBaseline='middle';g.font='900 49px system-ui'
 g.fillStyle='#fff6cc';g.fillText('保健室',31,118)
 g.fillStyle='#a3ffdc';g.fillRect(-109,112,44,14);g.fillRect(-94,97,14,44)
 careWalls.set(side,wall);return wall
}
function schoolCare(p){
 const {side,z:start}=hallSource(0,0),z=start-1.16*p
 const k=ease(unit((p-.21)/.37)),open=ease(unit((p-.65)/.19)),push=ease(unit((p-.82)/.18))
 const wall=markedWall(side),tw=wall.width,th=wall.height
 const size=Math.max(1.45,Math.min(4,3.7*H/W))
 c.save();c.translate(W/2,0);c.scale(-side,1)
 if(k<1){
  // Yaw the entire view. Trace rays into both side walls from the same moving eye.
  const step=W/cv.width*Math.max(1,Math.round(cv.width/1150))
  const f=.68*(1-k)+.43*size*.604*k,D=.295/.68*(1-k)+.604*k
  const target=z*(1-k),aim=.295*(1-k)/z
  const yaw=Math.atan2(D,target)-Math.atan2(aim,f)
  const sn=Math.sin(yaw),cs=Math.cos(yaw)
  const shift=Math.min(1.2,f*sn/cs)
  c.save();c.scale(-side,1)
  c.drawImage(schoolHall,-side*shift*W-W*(.5+shift),0,W*(1+2*shift),H)
  c.restore()
  for(let x=-W/2;x<W/2;x+=step){
   const q=-(x+step*.5)/W,ray=q*cs+f*sn,dist=Math.abs(ray)
   if(dist<.085)continue
   const forward=D*(f*cs-q*sn)/dist,den=D*f/dist
   const u=.139+.43*(forward-target)+(ray<0?side*.27:0)
   const span=Math.min(50,tw*.43*D*f*step/(W*dist*dist))
   const top=H*(.475-(.3599*(1-k)+.575*.604*k)/den)
   const bottom=H*(.502+(.328925*(1-k)+.538*.604*k)/den)
   const sx=Math.max(0,Math.min(tw-span,(u-Math.floor(u))*tw-span/2))
   c.globalAlpha=ease(unit((dist-.085)/.023))
   c.drawImage(ray>0&&u>=0&&u<.25?wall:schoolWall,sx,0,span,th,x,top,step+.6*W/cv.width,bottom-top+1)
   c.fillStyle='#45230e55';c.fillRect(x,bottom,step+1,H*.014)
  }
 }else{
  // Keep the room upright on both sides. The door folds back on its right hinge.
  const w=W*(size+(7.8-size)*push),h=H*1.14*(1+push),y=H*.5-h*.6/1.14
  const left=-.07*w,right=.069*w,top=y+h*.222,bottom=y+h*.955

  c.save();c.scale(-side,1)
  const iw=Math.max(W,H*infirmaryArt.width/infirmaryArt.height),ih=iw*infirmaryArt.height/infirmaryArt.width


  c.drawImage(infirmaryArt,-iw/2,(H-ih)*.29,iw,ih);c.restore()
  function part(u,v,du,dv,x,width){
   if(width>0)c.drawImage(wall,u*tw,v*th,du*tw,dv*th,x,y+v*h,width,dv*h)
  }
  part(0,0,1,.222,-.139*w,w)
  part(0,.955,1,.045,-.139*w,w)
  part(0,.222,.069,.733,-.139*w,.069*w)
  part(.208,.222,.792,.733,right,.792*w)
  // Rotate the leaf inward around the fixed hinge.
  if(open<1){
   const strips=48,angle=open*Math.PI/2,depth=.48*Math.sin(angle)
   const tx=t=>right-(right-left)*t*Math.cos(angle)/(1+depth*t)
   for(let j=0;j<strips;j++){
    const f=j/strips,x=tx(f),x0=tx((j+1)/strips),dh=(bottom-top)/(1+depth*f)
    c.drawImage(wall,(.208-.139*(j+1)/strips)*tw,.222*th,.139*tw/strips,.733*th,x0,(top+bottom-dh)/2,x-x0+.65,dh)
   }
   const bh=(bottom-top)/(1+depth)
   c.fillStyle='#583620';c.fillRect(tx(1)-w*.003*open,(top+bottom-bh)/2,w*.003*open,bh)
  }
  if(.139*w<W/2)c.drawImage(wall,-1.139*w,y,w,h)




 }
 c.restore()
}

const curtain=document.createElement('canvas')
curtain.id='curtain';curtain.setAttribute('aria-hidden','true');document.body.append(curtain)
function transition(fn,area=s.area){
 if(cut)return
 const duel=fn===roadEvent&&sight!=null&&sight>=0&&!tutor&&sightStats
 cut={area,start:clock,fn,duel:duel?{i:sight,wild:sightStats}:null,duration:reduceMotion.matches?.4:duel?(isGiant(sight)?2.25:1.52):fn===next?1.06:.77}
 curtain.style.display='block';ui.inert=true
}
function cutArt(im,z=1){
 const w=Math.max(W,H*im.width/im.height)*z,h=w*im.height/im.width
 c.drawImage(im,(W-w)/2,(H-h)*.48,w,h)
}
function duelArt(p,e){
 const k=ease(unit(Math.min(p,1-p)/.29)),r=Math.min(U*.29,W*.207)
 const split=.14*W
 for(const dir of [-1,1]){
  const foe=dir>0,base=foe?.758:.242,x=W*(base-dir*(p-.5)*.046)
  c.save()
  c.translate(dir*(1-k)*W*.67,0)
  c.beginPath();c.moveTo(W*.5+split,0);c.lineTo(foe?W:0,0);c.lineTo(foe?W:0,H);c.lineTo(W*.5-split,H);c.closePath();c.clip()
  cutArt(s.area?(foe?schoolArena:schoolHall):plates[+foe],1.12+.12*p)
  c.fillStyle=foe?grad(0,H,'#41163be6','#85273677','#390f2df5'):grad(0,H,'#05354bf5','#10786e66','#042536f5')
  c.fillRect(0,0,W,H)
  const y=H*.48-dir*H*.075
  for(let j=0;j<22;j++){
   const xx=W*((j*.381+1-dir*p*.52)%1),yy=H*((j*.273)%1)
   shimmer(xx,yy,U*(.004+j%5*.002),'#fff1adba')
  }
  c.save();c.shadowColor='#051e28';c.shadowBlur=U*.028;c.shadowOffsetY=U*.014
  if(foe)pet(e.i,x,y,r*(.95+p*.1),true,clock,'base',e.wild.form)
  else pet(s.buddy,x,y,r*(.95+p*.1),false,clock,'owned')
  c.restore()
  c.textAlign='center';c.textBaseline='middle';c.shadowColor='#000';c.shadowBlur=6
  c.font='900 '+U*.043+'px system-ui';c.fillStyle='#fff6d5'
  c.fillText(foe?wildName(e):titleOf(s.buddy),x,y+r*.76+U*.051,W*.36)
  c.fillStyle='#ffdc82';c.font='bold '+U*.029+'px system-ui'
  c.fillText('Lv. '+(foe?e.wild.lv:profile(s.buddy).lv),x,y+r*.76+U*.108)
  c.restore()
 }
 if(k<.96)return
 c.save();c.globalAlpha=unit((k-.96)*25)
 c.shadowColor='#ffb33a';c.shadowBlur=U*.03
 c.strokeStyle='#ffed9b';c.lineWidth=.005*U
 c.beginPath();c.moveTo(W*.5+split,0);c.lineTo(W*.5-split,H);c.stroke()
 c.translate(W*.5,H*.5);c.rotate(-.14)
 {const s=U*.08*(.98+.1*Math.sin(pi*unit((p-.25)*5)))
 oval(0,0,s,s,grad(-s,s,'#285455','#112633'),0,'#ffda71')
 c.shadowBlur=0;c.lineWidth=1.4;oval(0,0,s*.89,s*.89,'transparent',0,'#d79844')
 c.font='italic 1000 '+s*.95+'px Georgia';c.textAlign='center';c.textBaseline='middle';c.fillStyle=grad(-s*.5,s*.5,'#fff','#ffe086','#ec9328');c.fillText('VS',-s*.05,s*.07)
 shimmer(.69*s,-.68*s,.38*s,'#fff8cf');c.restore()}
}
function groveArt(p){
 const k=ease(unit(Math.min(p,1-p)/.44)),R=Math.hypot(W,H)*.55
 const x=W*.5,y=H*.47
 c.save();c.beginPath();c.rect(0,0,W,H);c.arc(x,y,R*(1-k),0,pi*2,true);c.clip('evenodd')
 cutArt(plates[1],1.42-.32*p)
 c.fillStyle='#123d3922';c.fillRect(0,0,W,H)
 for(let j=0;j<38;j++){
  const u=(.34*j+p*.7)%1,v=(.618*j+p*.3)%1
  if(j%3===0){
   c.save();c.translate(W*u,H*v);c.rotate(j+p*5);c.scale(U*.0012,U*.0012)
   path('M-21 0Q0 -19 21 0Q2 18 -21 0',grad(-9,9,'#ffff95','#80ba39','#26753a'))
   path('M-20 0L19 0',null,'#fff4a6');c.restore()
  }else shimmer(W*u,H*v,U*(.006+j%4*.003),'#fff7ae')
 }
 c.restore()
 if(k<1){c.save();c.globalAlpha=Math.sin(pi*k);c.strokeStyle='#ffed9e';c.lineWidth=U*.006;c.shadowBlur=U*.03;c.shadowColor='#ffdf59';c.beginPath();c.arc(x,y,R*(1-k),0,pi*2);c.stroke();c.restore()}
}
function advanceCut(){
 if(!cut)return
 const p=unit((clock-cut.start)/cut.duration)
 if(curtain.width!==cv.width||curtain.height!==cv.height){curtain.width=cv.width;curtain.height=cv.height}
 const old=c
 try{
  c=curtain.getContext('2d');c.setTransform(cv.width/W,0,0,cv.height/H,0,0);c.clearRect(0,0,W,H)
  if(reduceMotion.matches){c.globalAlpha=unit(Math.min(p,1-p)*2.5);cutArt(cut.area?schoolHall:plates[0]);c.globalAlpha=1}
  else if(isGiant(cut.duel?.i))giantArrival(cut.duel.i,p,true)
  else if(cut.duel)duelArt(p,cut.duel)
  else if(cut.area)academyCut(p)
  else groveArt(p)
 }finally{c=old}
 if(p>=.5&&cut.fn){const fn=cut.fn;cut.fn=null;fn()}
 if(p>=1){if(scenes.length)skipScene.style.display='block';curtain.style.display='none';ui.inert=!!scenes.length;cut=null}
}
















const regionOf=i=>isGiant(i)?i-30:i<20?Math.floor(i/10):Math.floor((i-20)/5)
const regional=[0,1].map(area=>names.map((_,i)=>i).filter(i=>regionOf(i)===area))
const rankSlots=[0,0,0,1,1,1,2,2,3,4],rankOdds=[51,28,12,5,2,2]
const rankOf=i=>isGiant(i)?5:i>=20?i%5:rankSlots[i%10],rankClass=i=>'quality ql'+rankOf(i)
// Stable save IDs are independent of the public catalogue numbers.
const dexOrder=names.map((_,i)=>i).sort((a,b)=>rankOf(a)-rankOf(b)||regionOf(a)-regionOf(b)||a-b)
const dexNumber=id=>dexOrder.indexOf(id)+1
const dexLabel=id=>String(dexNumber(id)).padStart(2,'0')
const adjacent=delta=>dexOrder[dexNumber(sheet)-1+delta]
function drawSpecies(area,roll=rand(100)){
 for(let rank=0;rank<rankOdds.length;rank++){
  roll-=(blessed(5)?[47,25,12,10,4,2]:rankOdds)[rank]
  if(roll<=0)return rank===5?30+area:pick(regional[area].filter(i=>rankOf(i)===rank))


 }
}
function badge(i){
 if(isGiant(i))return '<span class="giantGrade">巨靈級</span>'
 const k=rankOf(i)
 return '<span class="grade '+rankClass(i)+'"><span aria-hidden="true">'+['●','❧','◆','✦','♛'][k]+'</span>'+rarity[k]+'</span>'
}
const coaches=['學長','學姐','風紀','曾sir','校長','巡林員','捕蟲少年','植物學家','山林嚮導','古樹賢者']
const greetings=['下課了，來場友誼賽吧！','看看你的隊伍有多默契！','準備好迎接挑戰了嗎？','同學，聽講你最近數學進步咗喎！等我考吓你先。','讓我看看你學到了甚麼！','來一場森林試煉吧！','我的小夥伴也想來比賽！','誰的精靈更有活力呢？','先過我這一關吧！','讓我見識你的智慧吧！']
let visitorId=null
const guestHeight=()=>visitorId>=10?1.84:visitorId===3?3.04:2.58
function eventNPC(x,y,r){
 const im=eventImages[visitorId],h=guestHeight()*r,w=h*im.width/im.height
 c.drawImage(im,x-w/2,y-h-(visitorId>=10?r*.05*Math.sin(clock*4):0),w,h)
}
const problemId=q=>q.k+':'+q.id
function mistakes(){
 return bank.filter(q=>s.errors[problemId(q)]!=null&&s.topics.includes(q.k)&&(!s.mode||s.mode===(q.fill?2:1)))
}
function remember(e){
 const key=problemId(e)
 if(!e.good)s.errors[key]=0
 else if(s.errors[key]!=null&&++s.errors[key]>=2)delete s.errors[key]
}
function invite(id){
 const team=ready().includes(s.buddy)?[s.buddy]:[]
 s.invite={id,team,size:2,slot:team.length};phase='lesson';save();render()
}
function decline(){
 if(!s.invite)return
 delete s.invite;save();play()
}
function draftReady(d){
 return d&&d.id!==10&&[2,3].includes(d.size)&&d.team.length===d.size&&new Set(d.team).size===d.size&&d.team.every(i=>ready().includes(i))
}
function draftAction(action,value){
 const d=s.invite
 if(!d||d.id===10||cut||phase!=='lesson')return
 const pos=$('.benchList')?.scrollTop||0
 if(action==='back')d.confirmed=false
 else if(d.confirmed)return
 else if(action==='review'){
  if(!draftReady(d))return
  d.confirmed=true
 }else if(action==='size'){
  if(![2,3].includes(value)||value>ready().length||d.size===value)return
  d.size=value
  d.team.length=Math.min(value,d.team.length)
  d.slot=d.team.length<value?d.team.length:-1
 }else if(action==='slot'){
  if(value<0||value>=d.size||value>d.team.length)return
  d.slot=value
 }else if(action==='pick'){
  if(d.slot<0||!ready().includes(value))return
  const from=d.team.indexOf(value)
  if(from===d.slot)return
  if(from>=0){
   if(d.slot===d.team.length)return
   d.team[from]=d.team[d.slot]
  }
  d.team[d.slot]=value
  d.slot=d.team.length<d.size?d.team.length:-1
 }else return
 save();render()
 if($('.benchList'))$('.benchList').scrollTop=pos
 // Prevent a second tap on the previous screen from starting or declining a match.
 if(action==='review'||action==='back'){
  const button=$(action==='review'?'.draftFoot .sun':'.draftFoot .dark')
  if(button){button.disabled=true;setTimeout(()=>{button.disabled=false},500)}
 }
}
function trainerDraft(d){
 const available=ready().sort((a,b)=>dexNumber(a)-dexNumber(b))
 if(!d.size){
  d.team=[...new Set(d.team.filter(i=>available.includes(i)))].slice(0,3)
  d.size=d.team.length===3?3:2
  d.slot=d.team.length<d.size?d.team.length:-1
 }
 const {size,team,slot,id}=d,review=d.confirmed&&draftReady(d)
 const action=(a,v,inner,cls='',disabled=false)=>'<button class="'+cls+'" '+(disabled?'disabled':'onclick="draftAction(\''+a+'\','+v+')"')+'>'+inner+'</button>'
 const order=['首發','第二位','第三位']
 const petRow=i=>portrait(i)+'<span class="teamInfo"><b>'+titleOf(i)+'</b><small>Lv.'+profile(i).lv+'　HP '+profile(i).hp+'</small></span>'
 const slots=Array.from({length:size},(_,k)=>{
  const i=team[k],inner='<span class="orderNum">'+(k+1)+' · '+order[k]+'</span>'+(i==null?'<span class="emptySlot">＋ 待選</span>':petRow(i))
  return review?'<div class="teamSlot">'+inner+'</div>':action('slot',k,inner,'teamSlot'+(k===slot?' currentSlot':''),k>team.length)
 }).join('')
 const mode=[2,3].map(n=>action('size',n,n+' 對 '+n,n===size?'activeMode':'',available.length<n)).join('')
 const hint=available.length<2?'至少需要兩隻有體力的精靈':slot<0?'點上方位置更換精靈，或確認陣容':team[slot]==null?'請從下方選擇'+order[slot]+'精靈':'更換'+order[slot]+'精靈，選隊友可交換位置'
 const bench=review?'':available.map(i=>{
  const k=team.indexOf(i)
  return action('pick',i,petRow(i)+'<span class="pickFlag">'+(k<0?'＋':k===slot?'✓ '+(k+1):team[slot]!=null?'⇄ '+(k+1):'✓ '+(k+1))+'</span>','benchPet'+(k>=0?' inTeam':''),slot<0||k===slot||k>=0&&team[slot]==null)
 }).join('')
 return '<section class="trainerDraft'+(review?' teamReview':'')+'" aria-label="訓練師挑戰">'+
 '<div class="trainerSide'+(id===3?' tsang':'')+'">'+coachArt(id)+'<p>'+greetings[id]+'</p><small>勝利後每隻參戰精靈<br>獲得 '+boostXP(120)+' 經驗</small></div>'+
 '<div class="draftBody"><div class="draftHead"><h2>'+(review?'確認出戰順序':'安排出戰順序')+'</h2>'+(review?'<b>'+size+' 對 '+size+'</b>':'<div class="modePick">'+mode+'</div>')+'</div>'+
 '<div class="teamSlots" style="--count:'+size+'">'+slots+'</div>'+
 (review?'<p class="reviewTip">由左至右依次出戰，倒下後由下一隻接替。<br>訓練師的精靈不能捕捉。</p>':'<div class="draftHint" aria-live="polite">'+hint+'</div><div class="benchList">'+bench+'</div>')+
 '<div class="draftFoot">'+(review?action('back',0,'返回調整','dark')+btn('開始對戰','startMatch('+size+')','sun'):btn('下次再來','decline()','dark')+action('review',0,'確認陣容　'+team.length+' / '+size,'sun',!draftReady(d)))+'</div></div></section>'
}
function coachArt(id){
 return '<div class="guide">'+sprite('coach'+id,eventImages[id])+'<strong>'+(id===12?'幸運精靈 · 陳sir':id===11?'幸運精靈 · 芽米':coaches[id]||'錯題精靈 · 點點')+'</strong></div>'
}
function invitation(){
 const {id,team}=s.invite
 const pass=btn('下次再來','decline()','dark')
 let body
 if(id===10)body='<small>錯題簿　·　待複習 '+mistakes().length+' 題</small><h2>再試一次，好嗎？</h2><p>我帶來了上次答錯的題目。答對可獲得本級升級所需經驗的 30%（+'+studyXP(s.buddy,30)+' 點），連續答對兩次就能從錯題簿移除。</p><div class="actions">'+pass+btn('開始複習','beginRetry()','sun')+'</div>'
 else return trainerDraft(s.invite)
 return '<section class="lesson invite">'+coachArt(id)+'<div>'+body+'</div></section>'
}
function beginRetry(){
 if(s.invite?.id!==10)return
 const q=pick(mistakes())
 if(!q)return decline()
 delete s.invite
 s.e={...q,retry:true,ally:s.buddy,area:s.area,i:s.buddy,mine:profile(s.buddy).hp}
 typed='';phase='ask';save();render()
}
function retryView(e){
 if(e.offers&&e.good&&e.rate)return fairyChoice(e)
 const label=e.offers?'答對即可三選一　·　祝福維持 '+giftDuration(e)+' 場戰鬥':'錯題重溫　·　'+(s.errors[problemId(e)]??2)+' / 2'
 const intro='<div class="retryHost">'+coachArt(e.offers?fairyId(e):10)+'</div>'
 const note=e.good?(e.cleared?'已掌握！這題已從錯題簿移除。':'答對了！再答對一次就能移除。'):'再看看解法，下次一起試試！'
 const feedback='<b>'+note+'</b>'+math(formula(e.ans))+'<p>'+formula(e.why)+'</p>'+(e.good?'<strong>'+titleOf(e.ally)+'　經驗 +'+e.gain+(e.up?'　升至 Lv.'+profile(e.ally).lv:'')+'</strong>':'')+btn('繼續探索','next()','dark')
 return intro+'<div class="bubble q"><div class="scrollQ"><small>'+label+'</small><div class="stem"><div>'+formula(e.q)+'</div>'+figure(e.fig)+'</div></div></div><div class="bubble a"><div class="scrollA">'+(e.rate?feedback:e.fill?entry(e):bankOptions(e))+'</div></div>'
}
function startMatch(n){
 if(cut||!s.invite||s.invite.id===10||!s.invite.confirmed||s.invite.size!==n||!draftReady(s.invite))return
 const {id,team}=s.invite,players=team.slice(0,n)
 const pool=regional[s.area].slice()
 const lead=[0,1,6,8,9,4,9,1,3,8][id]
 const foes=players.map((i,k)=>{
  const j=pool.splice(k?rand(pool.length)-1:lead,1)[0]
  const lv=Math.max(1,profile(i).lv+(id%5===4?1:0))
  return {i:j,wild:wildStats(j,lv,lv>=25?2:lv>=10?1:0)}
 })
 s.match={id,players,foes,a:0,b:0};delete s.invite;matchRound();versus();sendOut(0)
}
function matchRound(keep=false){
 const m=s.match,ally=m.players[m.a],{i,wild}=m.foes[m.b]
 s.e={i,wild,ally,hp:keep?s.e.hp:wild.max,mine:profile(ally).hp,area:s.area,...question()}
 typed='';phase='ask';begin=clock;save();render()
}
function foeDown(){
 const m=s.match
 if(++m.b<m.foes.length){matchRound();sendOut(1);return}
 endMatch(true)
}
function relay(){
 if(!s.match||s.e.mine||phase!=='review')return
 if(++s.match.a<s.match.players.length){matchRound(true);sendOut(-1);return}
 endMatch(false)
}
function endMatch(won){
 const m=s.match
 if(!m||m.done)return
 m.done=true;m.won=won
 if(won){const k=m.players.length===3?"w3":"w2";s[k]=(s[k]||0)+1}
 if(won)m.rewards=m.players.map(i=>grow(i,boostXP(120)))
 s.e=null;phase='lesson';save();render()
 if(won)m.rewards.forEach((v,j)=>{if(v.up)growthShow({...v,ally:m.players[j]})})
}
function scoreView(){
 const m=s.match
 return '<section class="lesson">'+coachArt(m.id)+'<div><small>訓練師挑戰　·　'+m.players.length+' 對 '+m.players.length+'</small><h2>'+(m.won?'挑戰成功！':'下次再挑戰！')+'</h2><p>擊倒對方 '+m.b+' 隻　·　我方倒下 '+m.a+' 隻</p>'+(m.won?m.players.map((i,k)=>'<div>'+titleOf(i)+'　+'+m.rewards[k].gain+' 經驗 '+(m.rewards[k].up?'↑ Lv.'+profile(i).lv:'')+'</div>').join(''):'<p>調整隊伍次序，再來一場吧！</p>')+btn('繼續探索','next()','sun')+'</div></section>'
}
function matchFeedback(e,dmg){
 const m=s.match
 const info=e.good?'答對了！':e.mine?'我方 −'+e.damage+' HP':'我方精靈倒下了！'
 const action=e.good?btn('攻擊 −'+dmg+' HP','attack()','sun'):e.mine?btn('再答一題','round()','dark'):btn(m.a+1<m.players.length?'派出 '+titleOf(m.players[m.a+1]):'查看結果','relay()','sun')
 return info+math(formula(e.ans))+'<p>'+formula(e.why)+'</p>'+action
}

// Count completed encounters only. Resolve competing guarantees by how long they have been due.
function kwokDraw(){
 const pool=names.map((_,i)=>i)
 return Array.from({length:3},()=>pool.splice(rand(pool.length)-1,1)[0])
}
function kwokView(){
 const w=s.kwok,draw=w.cards,done=w.result
 const rewards=[
  ['生命之心',titleOf(s.buddy)+'<br>升一級並回滿血'],
  ['幸運四葉草','下次探索必遇<br>幸運精靈'],
  ['命運之牌','隨機抽出三種精靈<br>任選一隻帶走']
 ]
 const art=['<path fill="#ef6867" d="M32 55L9 32C-6 10 17 0 32 16C47 0 70 10 55 32Z"/><path fill="#fff6c2" d="M32 17L19 32H27V44H37V32H45Z"/>',
  [0,90,180,270].map(a=>'<path transform="rotate('+a+' 32 32)" fill="#25b476" d="M32 32C2 13 22 -1 32 9C42 -1 62 13 32 32Z"/>').join('')+'<circle cx="32" cy="32" r="6" fill="gold"/>',
  [-23,23,0].map(a=>'<g transform="rotate('+a+' 32 54)"><rect x="17" y="8" width="30" height="46" rx="4" fill="#243264"/><path fill="#ffdb77" d="M32 16L35 28L44 31L35 34L32 46L29 34L20 31L29 28Z"/></g>').join('')]
 const cards=done?'':rewards.map(([label,desc],k)=>{
  const i=draw?.[k]
  const contents=draw?portrait(i,true)+'<b>'+names[i]+'</b>'+badge(i)+'<small>'+(s.bag[i]?'已擁有 × '+s.bag[i]:'尚未收錄')+'</small>':
   '<svg viewBox="0 0 64 64" stroke="#ce9131" stroke-width="1.6" aria-hidden="true">'+art[k]+'</svg><b>'+label+'</b><small>'+desc+'</small>'
  return btn(contents,'markWish('+k+')','wishCard')
 }).join('')
 return '<section class="kwokBox"><div class="kwokHost"><img src="'+eventImages[13].src+'" alt=""><b>萬能精靈 · 郭sir</b></div><div class="wishBody"><h2>'+
 (done?'願望成真！':draw?'選一隻精靈帶走':'揀份禮物先！')+'</h2>'+
 (done?'<p>'+done+'</p>'+btn('繼續探索','endWish()','sun'):
 '<small>'+(draw?'兩地精靈均有機會出現，每種機率相同。':'今日你咁好彩，三份禮物任揀一份！')+'</small><div class="wishRow">'+cards+'</div><button class="wishOK sun" disabled onclick="takeWish()">'+(draw?'確認帶走':'確認選擇')+'</button>')+'</div></section>'
}
function markWish(k){
 const panel=ui.querySelector('.kwokBox')
 panel.querySelectorAll('.wishCard').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===k)))
 panel.querySelector('.wishOK').disabled=false
}
function takeWish(){
 const w=s.kwok,k=[...ui.querySelectorAll('.wishCard')].findIndex(b=>b.getAttribute('aria-pressed')==='true')
 if(!w||w.result||k<0)return
 let growth,unlock
 if(w.cards){
  const id=w.cards[k]
  if(!s.bag[id])unlock=id
  s.bag[id]=(s.bag[id]||0)+1;profile(id)
  w.result='獲得了'+names[id]+'！'+(unlock!=null?'已解鎖觀察筆記。':'目前擁有 '+s.bag[id]+' 隻。')
 }else if(k===0){
  const i=s.buddy,p=profile(i)
  growth={ally:i,...grow(i,need(p))}
  p.hp=power(i)[0]
  w.result=titleOf(i)+' 升至 Lv. '+p.lv+'，血量已回滿！'
 }else if(k===1){
  s.luckyNext=true
  w.result='下次向前行，必定遇見芽米或陳sir！'
 }else w.cards=kwokDraw()
 save();render();sound.effect(w.cards&&!w.result?'page':'success')
 if(growth)growthShow(growth)
 if(unlock!=null){sheet=unlock;ceremony({i:unlock},true)}
}
function endWish(){
 if(!s.kwok?.result)return
 delete s.kwok;save();play()
}

function eventKind(live,hurt,review,draw){
 if(s.luckyNext)return 'fairy'
 // Slot 37 replaces half of the old lesson roll 19.
 if(live&&draw===37)return 'kwok'
 const roll=Math.ceil(draw/2)
 if(!live||hurt&&s.stops>=5)return 'clinic'
 const due=[['lesson',s.gap-10],['coach',live>=2?s.coachGap-20:-1],['retry',review?s.retryGap-12:-1]]
 const first=due.sort((a,b)=>b[1]-a[1])[0]
 if(first[1]>=0)return first[0]
 if(hurt?roll<=3:roll>15&&roll<=18)return 'fairy'
 if(roll<=15)return hurt?'clinic':'wild'
 if(roll<=25)return 'lesson'
 if(roll<=32)return live>=2?'coach':'wild'
 if(roll<=40)return review?'retry':'wild'
 return 'wild'
}
function countVisit(kind){
 s.gap=kind==='lesson'?0:s.gap+1
 s.coachGap=kind==='coach'||ready().length<2?0:s.coachGap+1
 s.retryGap=kind==='retry'||!mistakes().length?0:s.retryGap+1
}
function planVisit(){
 tutor=false;sightStats=null;visitorId=null
 chooseLive()
 const kind=eventKind(ready().length,wounded().length,mistakes().length,rand(200))
 if(kind==='kwok')visitorId=13
 if(kind==='clinic')return -1
 if(kind==='coach')visitorId=(s.area?0:5)+rand(5)-1
 if(kind==='retry')visitorId=10
 if(kind==='fairy')visitorId=rand(100)<=30?12:11
 tutor=kind!=='wild'
 if(visitorId!=null)return 4








 const species=tutor?pick(regional[s.area]):drawSpecies(s.area)
 if(!tutor)sightStats=rollWild(species)
 return species
}
function roadEvent(){
 const i=sight
 sight=null;trail=0
 countVisit(i===-1?'clinic':visitorId===13?'kwok':visitorId>=11?'fairy':visitorId===10?'retry':visitorId!=null?'coach':tutor?'lesson':'wild')
 if(visitorId!=null){const id=visitorId;tutor=false;visitorId=null;if(id===13){s.kwok={};phase='lesson';save();render();sound.effect('success')}
 else if(id>=11){delete s.luckyNext;fairyQuiz(id)}else invite(id);return}
 if(tutor){tutor=false;startLesson(i);return}

 if(i===-1){s.clinic=true;s.stops=0;phase='clinic';save();render()}
 else{s.stops=wounded().length?s.stops+1:0;encounter(i,sightStats);sightStats=null}
}
const desks=new Image();desks.src='assets/maps/academy/desks.webp'
function hallSource(i,p){
 const flight=[12,18,19,28,29].includes(i)&&!tutor,shelf=!tutor&&[10,13,15,26,27].includes(i)
 // The same perspective and atlas offsets as paintHall. Keep one bay for the entire encounter.
 const u=flight?.365:shelf?.624:.139,d0=(steps-trail+2)*.29
 let best
 for(const side of [-1,1]){
  const offset=side>0?.71:.98
  const n=Math.ceil((d0+1.31)*.43+offset-u-1e-8)
  const depth=(n+u-offset)/.43-d0
  const score=Math.abs(depth-1.98)
  if(!best||score<best.score)best={side,score,depth}
 }
 const z=Math.max(.9,best.depth-p*1.16),a=.295/z
 return {side:best.side,z,a,flight,shelf}
}
function classDoor(side,z,p){
 const open=ease(unit(p/.135))*(1-ease(unit((p-.32)/.16)))
 if(!open)return
 // Open the existing teal classroom door, following its projected jambs.
 const l=.295/(z+.161),r=.295/(z-.161),top=a=>H*(.481-.69*a),floor=a=>H*(.502+1.06*a)
 c.save();c.translate(W/2,0);c.scale(side,1)
 c.beginPath();c.moveTo(l*W,top(l));c.lineTo(r*W,top(r));c.lineTo(r*W,floor(r));c.lineTo(l*W,floor(l));c.closePath();c.clip()
 const gap=(r-l)*open*.9
 c.globalAlpha=Math.min(1,open*6)
 c.drawImage(schoolArena,schoolArena.width*.26,0,schoolArena.width*.3,schoolArena.height,l*W,top(r),(r-l)*W,floor(r)-top(r))
 c.fillStyle=grad(top(r),floor(r),'#14212aa8','#25132263','#f6c47b6b')
 c.fillRect(l*W,top(r),(r-l)*W,floor(r)-top(r))
 const rail=(l+gap)*W
 c.drawImage(schoolWall,136,176,279,580,rail,top(r),(r-l)*W,floor(r)-top(r))
 c.fillStyle='#7f5128';c.fillRect(rail,top(r),2,floor(r)-top(r));c.restore()
}
function schoolGuest(i,p){
 const {side,z,a,flight,shelf}=hallSource(i,p)
 const exit=unit((p-.14)/.35),cross=ease(unit((p-.14)/.56))
 const advance=ease(unit((p-.32)/.65))
 const r=U*((.25*a+.013)*(1-advance)+.172*advance)
 const edge=W*a,peek=ease(unit((p-.07)/.09))
 const x=W*.5+side*((edge+r*.38*(1-peek)-r*.37*peek)*(1-cross)+U*.018*cross)
 const base=H*(.502+1.115*a),floor=base*(1-advance)+H*.798*advance
 const rise=shelf?H*(a*.86+.009):flight?H*(a*1.6+.01):0
 const airGap=flight?r*(.32+.075*Math.sin(steps*5)):0
 const arc=shelf?4*exit*(1-exit)*U*.099:0
 const bounce=!shelf&&!flight?(tutor?.009:i===16?.015:.05)*U*Math.abs(Math.sin(7*pi*exit+pi*3*advance))*(1-advance)*peek:0
 const y=floor-rise*(1-ease(exit))-airGap*ease(exit)-arc-bounce
 if(!flight&&!shelf)classDoor(side,z,p)
 c.save()
 c.globalAlpha=ease(unit((p-.045)/.085))
 c.save();c.globalAlpha*=flight||shelf?ease(exit):peek
 oval(x,floor,r*.66,r*.102,'#471e1259');c.restore()
 if(!flight&&!shelf&&p<.42){
  const jamb=W*.5+side*(edge+r*(-.55+1.9*ease(unit((p-.06)/.28))))
  c.beginPath();c.rect(side===1?0:jamb,0,side===1?jamb:W-jamb,H);c.clip()
 }
 if(visitorId!=null)eventNPC(x,y,r);else if(tutor){
  const h=2.58*r,w=h*lecturer.width/lecturer.height
  c.drawImage(lecturer,x-w/2,y-h,w,h)
 }else pet(i,x,y-r*.72,r,side>0,steps+i,'base',sightStats?.form||0)
 c.restore()
 visitorNotice(i,p,x,y,r,0)
}
function studyFurniture(){
 function row(left,bottom,width){
  const w=width*W,h=Math.min(w*desks.height/desks.width,H*.181)
  const x=left*W,y=bottom*H
  oval(x+w*.51,y-h*.127,w*.506,h*.118,'#5628133b')
  c.drawImage(desks,x,y-h,w,h)
 }
 row(.211,.44,.179)
 row(-.012,.509,.254)
}

function visitor(){
 if(sight==null||sight<0)return
 const i=sight,p=Math.min(1,(trail-2)/4),d=steps*.34
 if(isGiant(i))return giantArrival(i,p)
 if(s.area)return schoolGuest(i,p)
 const z=.94+(1-p)*1.92,r=U*.177/z
 const mid=W*.5+U*(.031*Math.sin(d*1.5)+(.046*Math.sin((z+d)*1.8)-.035*Math.sin(d*1.5))/z)
 const side=i%2?1:-1,air=tutor&&visitorId==null||[5,7,9].includes(i),grass=!air&&[0,1,3,6,20,21,22].includes(i)
 const entry=ease(unit(p/.46)),edge=Math.max(U,W*.59)*.49/z
 const offset=air?1-entry:grass?1-ease(unit(p/.32)):1-1.55*entry+.55*ease(unit((p-.46)/.38))
 const x=mid+side*(edge*offset+U*.012*Math.sin(trail*3)/z)
 const foot=H*(.345+.41/z)
 const hop=unit(p/.32)
 const jump=air?.24+.08*Math.sin(steps*5)+H*.37*(1-entry)/r:grass?1.67*Math.sin(pi*hop):.18*Math.abs(Math.sin(p*pi*8))*(1-p)



 c.save();c.globalAlpha=Math.min(1,p*10)
 c.save();c.globalAlpha*=air?entry:1;oval(x,foot,r*.66,r*.11,'#40250955');c.restore()
 if(visitorId!=null)eventNPC(x,foot,r);else if(tutor){
   const w=2*r,h=w*professor.height/professor.width
   c.drawImage(professor,x-w/2,foot-h-r*(.09+.04*Math.sin(clock*3)),w,h)
  }else pet(i,x,foot-r*(.72+jump),r,(grass||air||p<.49)?side>0:side<0,steps+i,'base',sightStats?.form||0)









 if(grass&&p<.51){
  c.save();c.globalAlpha*=1-ease(unit((p-.33)/.18))
  const size=r*2.35
  c.translate(mid+side*edge,foot);c.rotate(.08*Math.sin(hop*16)*(1-hop))
  c.drawImage(plates[3],2,628,623,624,-size*.5,-size*.89,size,size)
  for(let j=0;j<9;j++)oval(r*Math.cos(j*4)*hop*2,-r*(.55+Math.sin(hop*pi)*(1+j%3*.41)),r*.11,r*.04,j%2?'#a6cf41':'#609738',j+hop*4)
  c.restore()
 }
 c.restore();visitorNotice(i,p,x,foot,r,jump)
}
function visitorNotice(i,p,x,foot,r,jump){
 c.save()
 if(tutor&&p>.46){
  const size=Math.max(14,Math.min(U*.029,26)),h=size*2.25
  c.font='800 '+size+'px system-ui,"Microsoft JhengHei"'
  const text=visitorId===13?'今日你咁好彩，揀份禮物先！':visitorId===12?'答啱就送你五場祝福！':visitorId===11?'答對就送你兩場祝福！':visitorId===10?'一起重溫錯題吧！':visitorId!=null?'來一場精靈對戰吧！':'我來跟你上一堂課吧',w=Math.min(W*.88,c.measureText(text).width+size*2.1)
  const top=foot-r*((visitorId!=null?guestHeight():s.area?2.58:2*professor.height/professor.width)+.17)-h-size*.55
  c.translate(Math.max(w/2+5,Math.min(W-w/2-5,x)),top)
  c.globalAlpha*=ease(unit((p-.46)/.05))
  c.fillStyle=grad(0,h,'#fffef3','#fff2cd')
  c.strokeStyle='#80532a';c.lineWidth=2;c.lineJoin='round'
  c.shadowColor='#132e2877';c.shadowBlur=8;c.shadowOffsetY=3
  c.beginPath();c.moveTo(-w/2+h/2,0);c.lineTo(w/2-h/2,0)
  c.arc(w/2-h/2,h/2,h/2,-pi/2,pi/2)
  c.lineTo(size*.52,h);c.lineTo(0,h+size*.5);c.lineTo(-size*.52,h)
  c.lineTo(-w/2+h/2,h);c.arc(-w/2+h/2,h/2,h/2,pi/2,pi*1.5)
  c.closePath();c.fill();c.shadowColor='transparent';c.stroke()
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#12493f'
  c.fillText(text,0,h*.51,w-size)
 }else if(!tutor&&p>.77){
  const k=Math.min(1,(p-.77)*12)
  c.translate(x,foot-r*((i>=10?1.68:frames[i][3]/Math.max(frames[i][2],frames[i][3])*1.68)+jump+.31))
  c.scale(k,k);oval(0,0,U*.035,U*.035,'#fff3c9',0,'#794322')
  c.fillStyle='#bd4927';c.font='900 '+U*.052+'px system-ui';c.textAlign='center';c.textBaseline='middle';c.fillText('!',0,0)
 }
 c.restore()
}
let steps=0,trail=0
function landscape(t,battle){
 let im=s.area&&battle?schoolArena:plates[+battle],zoom=battle?1:phase==='home'?1.035+.013*Math.sin(t*.45):1
 let w=W*zoom,h=H*zoom
 if(!battle){w=Math.max(w,h*1.56);h=Math.max(h,w/2.1)}
 if(!battle&&(phase==='walk'||phase==='pause'||phase==='lesson')){if(s.area)schoolWalk();else forest()}else c.drawImage(im,(W-w)*.55,(H-h)*.40,w,h)
 if(battle&&s.area)studyFurniture()
 const arrival=sight===-1&&(phase==='walk'||phase==='pause')?ease(unit((trail-4.95)/.95)):0
 if(arrival){c.save();c.globalAlpha=arrival;clinicArt(true);c.restore()}
 c.save();c.globalAlpha=1-arrival
 let shade=c.createLinearGradient(0,0,0,H)
 shade.addColorStop(0,'#04223670');shade.addColorStop(.34,'#06273700');shade.addColorStop(.7,'#06273700');shade.addColorStop(1,'#05233665')
 c.fillStyle=shade;c.fillRect(0,0,W,H)
 for(let j=0;j<40;j++){
 let x=(j*.618%1)*W+U*.024*Math.sin(t*.6+j),y=H*(1-(j*.337+t*.03)%1),a=U*(.0024+.0018*Math.sin(t*2+j))
 oval(x,y,3*a,3*a,'#fff78638');oval(x,y,a,a,'#fffbbeed')
 }
 c.restore()
}
let roadMap
function makeRoad(){
 let a=document.createElement('canvas');a.width=2048;a.height=2048
 let g=a.getContext('2d'),im=plates[4],n=im.width
 for(let i=0;i<2;i++){
  g.drawImage(im,512,0,1024,1024)
  for(let side=0;side<2;side++)for(let j=0;j<4;j++){
   g.save();g.translate(1024+(side?1:-1)*(512+j*128),0)
   g.scale((side?1:-1)*(j%2?1:-1),1)
   g.drawImage(im,side?n*.875:0,0,n/8,n,j%2?0:-128,0,128,1024)
   g.restore()
  }
  g.translate(0,2048);g.scale(1,-1)
 }
 return a
}
let approachImage
function clinicApproach(p,focus){
 if(!approachImage){
  const im=approachImage=document.createElement('canvas')
  im.width=cottage.width;im.height=cottage.height
  const ctx=im.getContext('2d')
  ctx.scale(im.width,im.height)
  ctx.drawImage(cottage,0,0,1,1)
  ctx.globalCompositeOperation='destination-in'
  for(const axis of [0,1]){
   const g=ctx.createLinearGradient(0,0,axis,1-axis)
   for(const [k,v] of (axis?[[0,0],[.12,1],[.88,1],[1,0]]:[[0,0],[.11,1],[.6,1],[.82,0],[1,0]]))g.addColorStop(k,'rgba(0,0,0,'+v+')')
   ctx.fillStyle=g;ctx.fillRect(0,0,1,1)
  }
 }
 const full=Math.max(W,H*cottage.width/cottage.height),height=full*cottage.height/cottage.width
 const k=ease(unit((p-.04)/.94)),mix=ease(unit((p-.57)/.41))
 const z=.68+2.26*(1-k)
 const size=.68/z,w=full*size,h=height*size
 const x=(focus+.035*U*(1-p))*(1-k)+W*.5*k-w*.5
 const y=(H*.348)*(1-size)+(H-height)*.29*size
 c.save()
 c.globalAlpha=ease(unit(p/.23));c.drawImage(approachImage,x,y,w,h)
 if(mix){c.globalAlpha=mix;c.drawImage(cottage,x,y,w,h)}
 c.restore()
}
const clinicSign=new Image();clinicSign.src='assets/maps/forest/sign.webp'
function clinicMarker(p,focus){
 const z=2.07-2.52*p
 if(z<.32)return
 const r=U*.115/z
 c.save()
 c.globalAlpha=ease(unit(p/.135))*ease(unit((z-.32)/.42))
 const width=r*2.87,height=width*clinicSign.height/clinicSign.width
 c.translate(focus+Math.min(W*.42,U*.53)/z,H*(.345+.41/z))
 oval(0,-height*.066,width*.31,height*.06,'#162b1966')
 c.drawImage(clinicSign,-width*.5,-height,width,height)
 c.translate(width*.096,-height*.701)
 c.font='900 '+width*.128+'px "Microsoft JhengHei","PingFang TC",system-ui'
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 c.lineWidth=width*.015;c.strokeStyle='#421f10';c.shadowColor='#271305';c.shadowBlur=width*.018
 c.strokeText('精靈醫院',0,0,width*.53)
 c.fillStyle='#fff3c1';c.shadowBlur=0;c.fillText('精靈醫院',0,0,width*.53)
 c.restore()
}
















function forest(){
 roadMap??=makeRoad()
 let d=steps*.34, horizon=H*.345
 let focus=W*.5+U*.031*Math.sin(d*1.5),scale=Math.max(U,W*.59)
 let w=Math.max(W*1.23,H*1.82),h=w*.563
 c.drawImage(plates[0],focus-w*.55,horizon-h*.35,w,h)
 function center(z){return focus+U*(.046*Math.sin((z+d)*1.8)-.035*Math.sin(d*1.5))/z}
 let first=Math.floor(horizon+H*.068),stride=Math.max(1,Math.floor(H/400))
 for(let y=first;y<H;y+=stride){
  let z=.41*H/(y-horizon),zn=.41*H/(y+stride-horizon)
  let v=(2048-((z+d)*512)%2048),dh=(z-zn)*512,ww=scale*3.12/z
  c.globalAlpha=Math.min(1,(y-first)/(.16*H))
  c.drawImage(roadMap,0,v,2048,Math.min(2048-v,dh+.7),center(z)-ww/2,y,ww,stride+.7)
  if(v+dh>2048)c.drawImage(roadMap,0,0,2048,dh+v-2048,center(z)-ww/2,y,ww,stride+.7)
 }
 c.globalAlpha=1
 const visit=sight===-1?unit((trail-2)/4):0
 if(visit)clinicApproach(visit,focus)
 let scenery=[]
 for(let side of [-1,1])for(let j=Math.floor(d*3);j<=Math.ceil((d+4)*3);j++){
  let k=j+(side>0?2:0),z=j/3-d+(side>0?.156:0)+.046*Math.sin(j*36+side)
  if(z<.38||z>4)continue
  let type=k%3===0?(k%2):k%8===1?3:2
  if(type===2&&k%5===3)continue
  let size=(type<2?1.24:type===3?.49:.235)*(.91+.25*Math.sin(k*26+side))
  let edge=(type<2?1.025:type===3?.604:.487)+.049*Math.cos(k*18)
  scenery.push({z,type,size,side,edge,j})
 }
 for(let {z,type,size,side,edge,j} of scenery.sort((a,b)=>b.z-a.z)){
  let x=center(z)+side*scale*edge/z,y=horizon+H*.41/z,r=scale*size/z
  if(x+r*.55<0||x-r*.55>W)continue
  c.save();c.globalAlpha=Math.min(1,(4-z)*1.4,Math.max(0,(z-.38)*6))
  if(visit)c.globalAlpha*=1-ease(unit((visit-.32+z*.10)/.57))
  c.translate(x,y);c.scale((j%2===0?1:-1)*side,1)
  oval(0,0,r*.42,r*.061,'#182c1952')
  c.drawImage(plates[3],type%2*627+2,type<2?0:628,623,624,-r*.5,-r*.937,r,r)
  c.restore()
 }
 if(visit)clinicMarker(visit,focus)
}
const rawStats=[[108,39,12],[92,42,10],[96,46,8],[134,32,18],[113,36,15],[88,45,9],[114,41,13],[100,44,11],[98,47,10],[139,35,19],[95,44,10],[104,37,14],[88,46,9],[136,32,19],[99,45,10],[106,41,12],[112,39,15],[98,47,11],[110,43,14],[120,45,15]]
rawStats.push(...[[124,36,15],[112,34,18],[96,44,10],[101,45,9],[121,47,13],[132,32,17],[90,43,9],[106,43,12],[94,46,11],[115,46,15]])
const boost=i=>1+rankOf(i)*.05
const stats=rawStats.map((row,i)=>row.map(v=>Math.round(v*boost(i))))
const growth=(i,n)=>Math.round(n*boost(i))
function profile(i){return s.roster[i]??={hp:stats[i][0],lv:1,xp:0}}
function power(i){const n=profile(i).lv-1,[hp,atk,def]=stats[i],bonus=stage(i);return [hp+growth(i,5*n)+bonus*10,atk+growth(i,2*n)+bonus*3+(s.bag[i]>=3?3:0),def+growth(i,n)+bonus*2]}
function need(p){return 100+(p.lv-1)*20}
function studyXP(i,percent){return Math.round(need(profile(i))*percent/100)}
const forms=[
['翠葉獵犬','森林守護獸'],['花語兔','花冠月兔'],['月影貓','星夜靈貓'],['冰甲熊','極寒戰熊'],['靈木鹿','森羅神鹿'],['赤羽隼','焰日神隼'],['果園豚','豐收豚王'],['虹泡螈','霓海靈螈'],['潮汐企鵝','海皇企鵝'],['蜜星蜂','星冠蜂后'],["羽筆鼠","翰墨鼠王"],["柔擦兔","淨頁月兔"],["摺風雀","千紙靈凰"],["魔典龜","萬卷玄龜"],["白線貓","粉彩幻貓"],["珠算松鼠","彩珠算師"],["刻度企鵝","量度大師"],["星軌狐","星穹九尾狐"],["博學梟","賢者星梟"],["稜晶龍","幾何聖龍"]]
forms.push(...[["紅傘豬","金冠菇王"],["花蜜綿羊","琥珀羊皇"],["碧蓮靈蛇","翡翠蓮后"],["流光駿馬","夜幕天駒"],["黑曜戰虎","熾冠虎王"],["書囊蠻牛","金鈴學士牛"],["晨鐘雞","司時金羽雞"],["墨舞猿","丹青大聖"],["星頁蝠","星象賢蝠"],["星翼銀狼","天樞聖狼"]])
const stage=i=>s.roster?.[i]?.lv>=25?2:s.roster?.[i]?.lv>=10?1:0
const titleOf=i=>forms[i][stage(i)-1]||names[i]
const milestones={3:'攻擊 +3',5:'金葉頭像框',10:'極光配色',20:'森林之友稱號'}
function grow(i,gain){
 const p=profile(i),before=stage(i),lv=p.lv,oldPower=power(i)
 p.xp+=gain
 while(p.xp>=need(p)){p.xp-=need(p);p.lv++}
 return {gain,fromLv:lv,gains:power(i).map((v,j)=>v-oldPower[j]),up:p.lv>lv,evolved:stage(i)>before}
}
function reward(e){
 if(e.gain==null)Object.assign(e,grow(e.ally,battleXP(e)))
}
const facts=[
[0,'確定一個平面','三個點不在同一直線上，就能確定唯一一個平面。','試想三腳凳，三隻腳的位置不在同一直線上，才撐得穩。'],
[0,'直線與平面垂直','一條直線垂直於平面內兩條相交直線，就垂直於這個平面。','關鍵是「相交」。只找到兩條平行線還不夠。'],
[0,'異面直線','兩條直線若沒有任何一個平面能同時容納它們，就是異面直線。','在空間中，兩條直線不相交，也可能不平行。'],
[0,'異面直線所成的角','先把其中一條直線平移，使它與另一條直線相交。','取所成的銳角或直角。例如交角為 120°，要取 60°。'],
[0,'弧度與角度','π 弧度等於 180°。把弧度數乘以 180 再除以 π，就得到角度數。','例如 π/4 弧度 = 45°，3π/4 弧度 = 135°。'],
[0,'二面角','在兩平面的交線上取一點，分別在兩個半平面內作垂直於交線的射線。','這兩條射線的夾角，就是二面角的平面角。'],
[0,'長方體的面對角線','長方形的長、寬為 a、b，對角線長為 d。','由勾股定理，d² = a² + b²。例如長 4、寬 3，對角線長 5。'],
[0,'直線與平面平行','若平面外的直線平行於平面內的一條直線，它就平行於該平面。','別漏了「平面外」這個條件，否則直線也可能在平面內。'],
[1,'等可能事件','所有基本結果等可能時，概率等於有利結果數除以所有結果數。','袋中有 3 顆紅球、2 顆藍球，等可能抽一顆，抽到紅球的概率為 3/5。'],
[1,'對立事件','一件事發生與不發生的概率之和等於 1。','P(至少一次成功) = 1 − P(一次也不成功)。'],
[1,'互斥事件','若 A、B 不可能同時發生，P(A ∪ B) = P(A) + P(B)。','擲一次均勻骰子，出現 1 或 2 的概率是 1/6 + 1/6 = 1/3。'],
[1,'有序數對','連擲兩次骰子，第一次和第二次的位置不同。','(2, 5) 和 (5, 2) 是兩個不同的結果。先固定第一個數，再逐一列出第二個數。'],
[1,'中位數','先把數據由小到大排列。個數為偶數時，取中間兩個數的平均數。','例如 2、5、7、10 的中位數是 (5 + 7) ÷ 2 = 6。'],
[1,'眾數','出現次數最多的數就是眾數，一組數據可以有多個眾數。','例如 1、2、2、4、4、7 的眾數是 2 和 4。'],
[1,'方差','先找平均數，再把每個數與平均數的差平方，最後求這些平方的平均數。','例如 2、4、6 的平均數是 4，方差是 (4 + 0 + 4) ÷ 3 = 8/3。'],
[1,'分層抽樣','各組之間差異較大時，可以先分層，再從每一層隨機抽取樣本。','按比例抽樣時，某層抽取人數 = 樣本容量 × 該層人數 ÷ 總人數。'],
[2,"向量看方向","從 A 指向 B，座標用終點減起點。","A(2,−1)、B(5,3)，向量 AB 為 (3,4)，反向則為 (−3,−4)。"],
[2,"向量相加","橫分量相加，縱分量也相加。","先走 (3,2)，再走 (−1,4)，總位移為 (2,6)。"],
[2,"負數倍的向量","乘負數會反向，長度乘以該數的絕對值。","−2 × (3,−1) = (−6,2)，長度變成兩倍。"],
[2,"數量積判垂直","兩個非零向量的對應分量相乘再相加，結果為零就互相垂直。","(2,3) 與 (3,−2) 的數量積為 6−6 = 0。"],
[2,"方向向量與斜率","方向向量為 (a,b)，若 a ≠ 0，斜率就是 b ÷ a。","方向為 (−2,6)，斜率為 −3，往右走時直線下降。"],
[3,"點斜式的兩個條件","知道一點 (a,b) 和斜率 k，可寫成 y−b = k(x−a)。","過 (2,3)，斜率為 4，得 y−3 = 4(x−2)。"],
[3,"減去負數","代入負座標時先寫括號，再把減負數改成加法。","過 (−2,−5)，斜率為 3，得 y+5 = 3(x+2)。"],
[3,"水平線","斜率為 0，所有點的縱座標都相同。","過 (7,−2) 的水平線是 y = −2。"],
[3,"豎直線","豎直線沒有斜率，直接寫橫座標即可。","過 (3,5) 的豎直線是 x = 3，別寫成 y = 3。"],
[3,"從平行線找斜率","與已知斜線平行，就沿用它的斜率，再代入新點。","過 (1,4) 且平行於 y = 2x+1，得 y−4 = 2(x−1)。"],
[4,"先求兩點間的斜率","橫座標不同時，用縱座標之差除以橫座標之差，兩次相減要同序。","從 (1,2) 到 (4,8)，斜率為 (8−2) ÷ (4−1) = 2。"],
[4,"兩點式交叉相乘","過兩相異點 (a,b)、(c,d)，可寫 (c−a)(y−b) = (d−b)(x−a)。","過 (1,2)、(3,5)，得 2(y−2) = 3(x−1)。"],
[4,"兩點同一列","兩點的橫座標相同時，不能除以橫座標之差。","(4,1)、(4,8) 決定直線 x = 4。"],
[4,"兩點同一行","兩點的縱座標相同時，直接寫水平線方程。","(−3,6)、(2,6) 決定直線 y = 6。"],
[4,"用兩點驗算","把兩點分別代回，兩次都要成立。","y = 2x+1 通過 (1,3)，卻不通過 (2,4)，因為 2×2+1 = 5。"],
[5,"一般式的條件","Ax+By+C = 0 中，A 和 B 不能同時為 0。","0x+2y−6 = 0 仍是直線，化簡得 y = 3。"],
[5,"移項要變號","把所有項放到同一邊，另一邊只留下 0。","y = 3x−2 可整理成 3x−y−2 = 0。"],
[5,"從係數讀斜率","B ≠ 0 時，Ax+By+C = 0 的斜率是 −A ÷ B。","2x−4y+7 = 0 的斜率為 1/2。"],
[5,"截距別弄反","求橫截距令 y = 0，求縱截距令 x = 0。","2x+3y−6 = 0 與兩軸交於 (3,0)、(0,2)。"],
[5,"同一條線的不同寫法","整條方程同乘或同除一個非零數，直線不變。","4x−6y+8 = 0 除以 2，得到 2x−3y+4 = 0。"],
[6,"交點要滿足兩式","交點同時落在兩條線上，可以聯立求解。","y = x+1 與 y = 5−x，令 x+1 = 5−x，交點為 (2,3)。"],
[6,"加法消元","某一未知數的係數互為相反數時，兩式相加就能消去它。","x+y = 7，x−y = 1，相加得 2x = 8，交點為 (4,3)。"],
[6,"遇到豎直線","已知 x 的值，直接代入另一條直線。","x = −2 與 y = 3x+1 的交點為 (−2,−5)。"],
[6,"平行還是重合","兩式化成斜截式後，若斜率相同，就比較縱截距。","y = 2x+1 與 y = 2x−3 平行，沒有交點。"],
[6,"無限多個公共點","若一式是另一式的非零倍，兩線重合。","x+y = 3 和 2x+2y = 6 表示同一條直線。"],
[7,"兩點距離","把橫、縱座標之差分別平方，相加後開平方根。","從 (1,2) 到 (4,6)，距離為 √(3²+4²) = 5。"],
[7,"同一條水平線","縱座標相同時，距離就是橫座標之差的絕對值。","(−4,3) 到 (2,3) 相距 6。"],
[7,"到原點的距離","點 (x,y) 到原點的距離是 √(x²+y²)。","(−5,12) 到原點的距離為 √169 = 13。"],
[7,"比較長短不用開根","距離非負，比較距離的平方就能判斷遠近。","(3,4) 和 (1,5) 到原點的距離平方為 25 和 26，前者較近。"],
[7,"由距離反求座標","解平方方程要考慮正負兩個方向。","(x,0) 到 (2,0) 相距 3，所以 x = 5 或 −1。"],
[8,"點到直線的距離","把點代入 Ax+By+C，取絕對值，再除以 √(A²+B²)。","原點到 3x+4y−10 = 0 的距離是 10 ÷ 5 = 2。"],
[8,"先化成一般式","用距離公式前，先把等號右邊整理成 0。","y = 2x+3 化為 2x−y+3 = 0，分母是 √5。"],
[8,"分子記得取絕對值","代入後可能得到負數，距離一定非負。","(1,1) 到 3x+4y−12 = 0 的距離是 ∣−5∣ ÷ 5 = 1。"],
[8,"點在線上","若代入後分子為 0，表示這個點就在直線上。","(2,1) 滿足 x+2y−4 = 0，距離為 0。"],
[8,"到豎直線的捷徑","從點向豎直線作垂線，只需計算水平方向的距離。","(−2,7) 到 x = 3 的距離為 5。"],
[9,"先統一係數","用常數項之差求平行線距離前，x 和 y 的係數要分別相同。","2x+2y−8 = 0 先除以 2，再與 x+y−1 = 0 比較。"],
[9,"平行線距離公式","兩線同為 Ax+By+C = 0 的形式且 A、B 相同，常數項差的絕對值除以 √(A²+B²) 即為距離。","3x+4y+1 = 0 與 3x+4y−9 = 0 相距 10 ÷ 5 = 2。"],
[9,"符號相反也要整理","若兩個一次項係數都相反，把其中一式整體乘以 −1。","−3x−4y+5 = 0 等同 3x+4y−5 = 0。"],
[9,"取一點也能求距離","任取第一條平行線上的一點，求它到另一條線的距離。","原點在 3x+4y = 0 上，它到 3x+4y = 15 的距離是 3。"],
[9,"平行於座標軸","兩條水平線看高度差，兩條豎直線看左右距離。","y = −3 和 y = 5 相距 8。"],
[10,"圓的標準方程","圓心 (a,b)、半徑 r 的圓滿足 (x−a)²+(y−b)² = r²。","圓心 (2,3)、半徑 4，方程為 (x−2)²+(y−3)² = 16。"],
[10,"圓心的正負號","令兩個括號分別等於 0，就能讀出圓心。","(x+3)²+(y−1)² = 9 的圓心為 (−3,1)。"],
[10,"半徑還要開根","標準方程右方是半徑的平方。","x²+y² = 49 的半徑為 7，直徑為 14。"],
[10,"已知直徑兩端","兩端點的中點是圓心，兩點距離的一半是半徑。","直徑端點為 (−2,0)、(6,0)，圓心為 (2,0)，半徑為 4。"],
[10,"點在圓內還是圓外","把點代入標準方程左邊，與半徑平方比較。","(1,2) 代入 x²+y² 得 5，小於 9，所以在圓 x²+y² = 9 內。"],
[11,"辨認圓的一般式","整理成 x²+y²+Dx+Ey+F = 0 後，還要確認半徑平方為正。","x²+y²+1 = 0 沒有實數解，不能表示圓。"],
[11,"一次項找圓心","二次項係數都為 1 時，將 x、y 的一次項係數分別變號再除以 2。","x²+y²−6x+4y−3 = 0 的圓心為 (3,−2)。"],
[11,"配方別漏常數","配成完全平方時，加了多少就要減回多少。","x²−8x = (x−4)²−16。"],
[11,"配方求半徑","把兩組平方項留在左邊，常數移到右邊再開根。","x²+y²−4x+6y+4 = 0 化成 (x−2)²+(y+3)² = 9，半徑為 3。"],
[11,"退化成一點","配方後若右邊是 0，只有圓心那一個點滿足方程。","x²+y²−2x+1 = 0 只有解 (1,0)。"],
[12,"直線與圓相交","圓心到直線的距離 d 小於半徑 r 時，有兩個交點。","圓 x²+y² = 25 與 y = 3 交於 (−4,3)、(4,3)。"],
[12,"判斷相切","圓心到直線的距離等於半徑時，只有一個公共點。","圓 x²+y² = 25 與 x = 5 相切於 (5,0)。"],
[12,"判斷相離","圓心到直線的距離大於半徑時，沒有公共點。","圓 x²+y² = 9 與 y = −4 相離，因為 4 > 3。"],
[12,"弦長怎樣求","圓心到弦的垂線平分弦。用勾股定理求半弦長，再乘 2。","半徑 5，弦心距 3，半弦長為 4，弦長為 8。"],
[12,"切線與半徑","切線垂直於經過切點的半徑。","圓 x²+y² = 16 在 (0,4) 處的半徑豎直，切線為 y = 4。"],
[13,"兩圓外離","圓心距大於兩半徑之和時，兩圓互不接觸。","半徑為 3 和 2，圓心距為 6，因為 6 > 5，所以外離。"],
[13,"兩圓外切","圓心距等於兩半徑之和時，兩圓外切。","半徑為 4 和 3，圓心距為 7，只有一個公共點。"],
[13,"兩圓相交","圓心距大於兩半徑之差的絕對值，且小於兩半徑之和時，有兩個交點。","半徑為 5 和 2，圓心距為 4，因為 3 < 4 < 7，所以相交。"],
[13,"兩圓內切","兩半徑不同，圓心距等於大半徑減小半徑時，兩圓內切。","半徑為 6 和 2，圓心距為 4，小圓在大圓內與它接觸。"],
[13,"內含與重合","圓心距小於半徑差的絕對值時，一圓在另一圓內且不接觸。","同心而半徑為 5 和 3 時是內含。同心又等半徑時才是重合。"]
]
let tutor=false
function startLesson(i){
 const pool=facts.map((f,n)=>n).filter(n=>s.topics.includes(facts[n][0]))
 const fresh=pool.filter(n=>!s.studied.includes(n))
 if(!fresh.length)s.studied=s.studied.filter(n=>!pool.includes(n))
 const id=pick(fresh.length?fresh:pool.filter(n=>n!==s.lastTip))
 s.lesson={id,i,ally:s.buddy};s.lastTip=id;s.studied.push(id);s.gap=0;phase='lesson';save();render()
}
function understood(){
 if(phase!=='lesson'||!s.lesson||s.lesson.done||cut)return
 const v=s.lesson
 Object.assign(v,grow(v.ally,studyXP(v.ally,10)),{done:true})
 save();render();if(v.up)ceremony(v,false)
}
function leaveLesson(){
 if(!s.lesson?.done)return
 s.lesson=null;save();play()
}
function lessonView(){
 const {i,id,ally,done,up,evolved}=s.lesson,[k,title,tip,example]=facts[id]
 const head=done?(evolved?'進化成功！':up?'升級了！':'課堂完成！'):title
 return '<section class="lesson '+(evolved?'bloom':'')+'"><div class="guide">'+(done?portrait(ally):'<img src="'+(s.area?lecturer:professor).src+'">')+'<strong>'+(done?titleOf(ally):s.area?'星澄博士':'森羽博士')+'</strong></div><div><small>✦ 精靈小課堂　·　'+topics[k]+'</small><h2>'+head+'</h2>'+(done?'<p>'+titleOf(ally)+'　經驗 +'+s.lesson.gain+'</p>'+progress(ally)+btn('繼續探索','leaveLesson()','sun'):'<p>'+formula(tip)+'</p><div class="example">'+formula(example)+'</div>'+btn('知道了','understood()','sun')+'<small>'+titleOf(ally)+'　本級經驗 10%（+'+studyXP(ally,10)+' 點）</small>')+'</div></section>'
}
function chooseSkin(i,v){
 if(!s.bag[i]||!['base','aurora'].includes(v)||v==='aurora'&&s.bag[i]<10)return
 profile(i).skin=v;save();detailsOf(i)
}
function growthCard(i){
 const p=profile(i),n=s.bag[i],tier=stage(i),next=[10,25][tier]
 return '<div class="journey"><small>'+rarity[rankOf(i)]+'　基礎能力及成長 +'+rankOf(i)*5+'%　暴擊率 +'+[0,1,2,3,5][rankOf(i)]+' 個百分點</small><strong>進化路線</strong><div>'+[names[i],...forms[i]].map((v,k)=>'<span class="'+(k===tier?'current':'')+'">'+v+'<br>Lv.'+[1,10,25][k]+'</span>').join(' › ')+'</div><small>'+(next?'再升 '+(next-p.lv)+' 級進化':'已達最終形態')+'</small><div class="marks">'+Object.keys(milestones).map(m=>'<span>'+(n>=m?'✓ ':'')+m+' 隻 '+milestones[m]+'</span>').join('')+'</div>'+((n>=10)?['原色','極光'].map((name,k)=>{const v=['base','aurora'][k];return btn(name,'chooseSkin('+i+',&quot;'+v+'&quot;)',(p.skin||'base')===v?'on':'')}).join(''):'')+'</div>'
}


function progress(i){let p=profile(i);return 'Lv. '+p.lv+'　經驗 '+p.xp+' / '+need(p)+'<div class="bar exp"><div style="background:#ffbc45;width:'+100*p.xp/need(p)+'%"></div></div>'}

function owned(){return names.map((_,i)=>i).filter(i=>s.bag[i]>0)}
function ready(){return owned().filter(i=>profile(i).hp>0)}
function selectBuddy(i){if(!names[i]||!s.bag[i]||!profile(i).hp||s.e)return;s.buddy=i;closePanel()}
function chooseLive(){if(!profile(s.buddy).hp)s.buddy=ready()[0]??s.buddy}
function wounded(){return owned().filter(i=>profile(i).hp<power(i)[0])}

function heal(){sound.effect('growth',.6);
if(phase!='clinic')return
for(let i of owned())profile(i).hp=power(i)[0]
chooseLive();s.clinic=false;s.stops=0;phase='healed';save();render()}
function leave(){
if(phase!='healed'&&!ready().length)return
s.clinic=false;save();play()}
function clinicArt(overlay=false){
 const care=s.area?infirmaryArt:cottage,w=Math.max(W,H*care.width/care.height),h=w*care.height/care.width
 if(!overlay) c.drawImage(care,(W-w)/2,(H-h)*.29,w,h)
 c.fillStyle=grad(0,H,'#12483800','#12483800','#0627279c');c.fillRect(0,0,W,H)
 c.save()
 for(let j=0;j<32;j++){
  c.save();  let f=(clock*(phase==='healed'?.28:.09)+j*.618)%1
  c.globalAlpha*=Math.sin(f*pi)*.84
  let x=W*(.5+.42*Math.sin(j*21)+.023*Math.sin(clock+j)),y=H*(1-f*.84)
  c.fillStyle='#fff7a3';c.shadowColor='#ffd850';c.shadowBlur=8
  if(phase==='healed'&&j%3===0){
   c.fillStyle='#a2ffdb';c.fillRect(x-U*.011,y-U*.003,.022*U,.006*U);c.fillRect(x-U*.003,y-U*.011,.006*U,.022*U)
  }else oval(x,y,U*.003,U*.003,'#fff8b4');c.restore()
 }
 c.restore()
}
const critRates=[14,18,16,9,12,20,11,17,15,10,17,13,20,8,18,16,12,19,15,17,10,11,17,19,15,9,21,16,20,17].map((v,i)=>v+[0,1,2,3,5][rankOf(i)])
function rollHit(e,back){
 e.critical=rand(100)<=(back?(isGiant(e.i)?(e.i===30?10:23):critRates[e.i]):allyCrit(e.ally))
 const base=back?hit(e.i,e.ally,true):hit(e.ally,e.i)
 return Math.round(base*(e.critical?1.5:1))
}
function cinematic(t,back){
 const dir=back?-1:1,impact=1.03
 const u=t<.46?t*.19/.46:t<impact?.19+(t-.46)*.43/.57:t<1.33?.62+(t-impact)*.14:.662+(t-1.33)*.498/.54
 const travel=ease(unit((t-.49)/.51)),zoom=ease(unit(t/.35))*(1-ease(unit((t-1.35)/.52)))
 const scale=1+zoom*(1.04-.37*travel),focus=dir*(travel*2-1)
 const x=W*(.5+focus*(.343-.062*travel)),y=H*(.5-focus*.19)
 const j=t<impact?0:Math.sin((t-impact)*85)*U*.012*(1-unit((t-impact)/.21))
 c.save();c.translate(j+Math.min(0,Math.max(W*(1-scale),W/2-scale*x)),Math.min(0,Math.max(H*(1-scale),H/2-scale*y)))
 c.scale(scale,scale);return u
}
function critOverlay(t,back){
 const p=unit((t-1.03)/.72),fade=unit(t/.18)*(1-unit((t-1.48)/.39))
 c.save();c.globalAlpha=fade
 c.fillStyle='#061e27ec';c.fillRect(0,0,W,H*.078);c.fillRect(0,H*.922,W,H*.078)
 c.fillStyle='#ffcf68';c.fillRect(0,H*.078,W,2);c.fillRect(0,H*.922,W,2)
 c.translate(W/2,H/2)
 for(let n=0;n<52;n++){
  c.save();c.rotate(n*2*pi/52)
  let r=U*(.31+.13*Math.sin(n*43+t*8)+.27*p)
  c.beginPath();c.moveTo(r,0);c.lineTo(W+H,-U*.019);c.lineTo(W+H,U*.019);c.fillStyle=n%3?'#fff6af66':'#ff9e4188';c.fill();c.restore()
 }
 c.translate(0,H*.317);c.rotate(-.065)
 if(t<.72){c.restore();return}
 let label=t<1.03?(back?wildName(s.e):titleOf(s.e.ally))+'  ✦  '+styles[back?s.e.i:s.e.ally][0]:'暴擊！  −'+s.e.damage+' HP'
 c.font='1000 '+U*(t<1.03?.054:.084+.018*Math.sin(pi*unit(p*4)))+'px system-ui'
 c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
 c.lineWidth=U*.021;c.strokeStyle='#3d1813';c.strokeText(label,0,0,W*.9)
 c.lineWidth=U*.011;c.strokeStyle='#b54313';c.strokeText(label,0,0,W*.9)
 c.fillStyle=grad(-U*.04,U*.04,'#fff','#fff39a','#ffa820');c.fillText(label,0,0,W*.9);c.restore()
}























function giantMeter(e,hp){
 const max=e.wild.max
 return '<aside class="giantMeter '+(e.i===31?'astral':'grove')+'" aria-label="巨靈級 '+wildName(e)+'，無法捕捉">'+badge(e.i)+'<b>'+wildName(e)+'</b><small>Lv. '+e.wild.lv+'</small>'+
 '<div class="giantRail" role="meter" aria-label="巨靈血量" aria-valuemin="0" aria-valuemax="'+max+'" aria-valuenow="'+hp+'"><i style="width:'+100*hp/max+'%"></i></div>'+
 '<strong><span>'+hp+'</span> / '+max+'</strong><small>無法捕捉</small></aside>'
}
function meter(i,hp,ally){
 if(!ally&&isGiant(i))return giantMeter(s.e,hp)
 const e=s.e,m=s.match,max=ally?power(i)[0]:e.wild.max
 const pct=Math.min(100,Math.max(0,100*hp/max))
 const title=ally?titleOf(i):wildName(e),level=ally?profile(i).lv:e.wild.lv
 const detail=m?(ally?'我方 '+(m.a+1)+'/'+m.players.length:coaches[m.id]+' '+(m.b+1)+'/'+m.foes.length):ally?'出戰中':isGiant(i)?'無法捕捉':'捕捉 '+chance()+'%'
 return '<aside class="combat '+(ally?'ally':'wild')+' '+rankClass(i)+'" aria-label="'+(ally?'我方':'對方')+'精靈">'+
 '<div class="duelIcon">'+portrait(i,!ally,'',ally?0:e.wild.form)+'</div><div class="combatTitle">'+badge(i)+'<b>'+title+'</b><strong>Lv. '+level+'</strong></div>'+
 '<div class="lifeRail" role="meter" aria-label="血量" aria-valuemin="0" aria-valuemax="'+max+'" aria-valuenow="'+hp+'"><i style="width:'+pct+'%;--fill:'+(pct>50?'#43df9c':pct>25?'#ffbd46':'#ff685b')+'"></i></div>'+
 '<div class="combatFoot"><span><b>HP</b> '+hp+' <small>/ '+max+'</small></span><strong>'+detail+'</strong></div></aside>'
}






const styles=[
 ['嫩葉飛撲','#88da49','M-23 5 Q-11 -21 23 -6 Q14 17 -23 5 L9 -3Z'],
 ['落花連跳','#ff95b5','M0 17C-34 -3 -9 -25 0 -11C10 -25 30 -4 0 17Z'],
 ['弦月突襲','#aa9cff','M-16 -22Q31 -4 -16 22Q12 0 -16 -22Z'],
 ['冰晶重拳','#55cfff','M-18 0L-5 -15L22 0L-4 15Z'],
 ['藤角衝鋒','#61ca84','M-24 6Q-2 4 15 -15L8 -4L24 -5Q12 4 -24 6Z'],
 ['烈焰俯衝','#ff7536','M-29 -8Q-10 -4 -15 -16Q25 -7 18 6Q8 23 -20 8L-9 7Z'],
 ['蘋果滾撞','#f75543','M0 -10C19 -22 23 5 6 16L0 14L-6 16C-22 8 -20 -23 0 -10M0 -11Q1 -24 14 -20Q10 -11 0 -11'],
 ['泡泡迴旋','#ee9eff','M-14 0A14 14 0 1 0 14 0A14 14 0 1 0 -14 0'],
 ['浪尖滑撞','#30dbef','M-26 10Q-12 -19 16 -13Q1 -6 12 2L26 3Q11 16 -26 10Z'],
 ['星芒突刺','#ffc734','M0 -21L6 -6L21 0L6 6L0 21L-6 6L-21 0L-6 -6Z'],["墨滴飛濺","#7056d5","M0 -22Q26 14 0 17Q-26 14 0 -22Z"],["橡皮彈跳","#ff98b8","M-19 1L-5 -13H19L5 1L-8 14H-19Z"],["紙翼旋風","#78e9de","M-22 -10L24 0L-16 14L-5 1Z"],["魔典翻頁","#ffbd59","M-21 -13L0 -7L21 -13V11L0 16L-21 11Z"],["粉筆劃痕","#dcf8ff","M-18 12L12 -18L18 -12L-12 18Z"],["彩珠連擊","#fb8658","M-14 0A14 14 0 1 0 14 0A14 14 0 1 0 -14 0"],["刻度滑衝","#ffcf52","M-22 -6H22V6H-22ZM0 -6V0M10 -6V0M-10 -6V0"],["星軌奔襲","#8caaff","M0 -23L5 -5L20 0L5 5L0 23L-5 5L-20 0L-5 -5Z"],["卷軸風暴","#ffe6a6","M-18 -9Q0 -21 18 -9V10Q0 -2 -18 10Z"],["稜晶折射","#5ee7ff","M0 -20L20 14H-20ZM0 -20V6L20 14M0 6L-20 14"]
]
styles.push(...[["蕈傘衝撞","#f27549","M-18 0Q0 -30 18 0H5L8 15H-8L-5 0Z"],["蜜晶護角","#ffc632","M-16 0L-8 -14H8L16 0L8 14H-8Z"],["蓮華綻放","#ff92bd","M0 16Q-17 2 0 -20Q17 2 0 16M0 16Q-20 13 -20 -6Q-5 -5 0 16M0 16Q20 13 20 -6Q5 -5 0 16"],["極光奔馳","#45f5ea","M-21 10L-2 -12L-3 -2L21 -10L-4 14L0 3Z"],["曜炎裂爪","#ff6833","M-20 17L-9 -16L-7 -4ZM-7 17L4 -16L6 -4ZM6 17L17 -16L19 -4Z"],["鉛芯突進","#53d5b3","M-18 -4H9L20 0L9 5H-18Z"],["晨鐘震波","#ffd455","M-15 8Q-9 4 -10 -7Q0 -24 10 -7Q9 4 15 8ZM-4 11H4L0 17Z"],["潑墨連筆","#ef5555","M-18 16Q-20 -4 0 -4L16 -19L19 -16L4 0Q3 15 -18 16"],["星圖迴聲","#be91ff","M-21 -10L-4 -4L0 -11L4 -4L21 -10L13 9L6 5L0 14L-6 5L-13 9Z"],["天樞翼斬","#70caff","M0 -23L5 -5L18 0L5 5L0 23L-5 5L-18 0L-5 -5Z"]])
styles.push(['山嶽震擊','#ffac3d','M-18 10L-8 -12L3 -4L10 -18L22 10Z'],['稜光星陣','#76faff','M0 -23L14 0L0 23L-14 0Z'])
reactions.push(3,7)
const unit=n=>Math.min(1,Math.max(0,n)),ease=n=>n*n*(3-2*n),pi=Math.PI
function mote(i,x,y,r,angle){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(r/20,r/20);c.lineWidth=1.7
 path(styles[i][2],styles[i][1]+(i===7?'88':'ee'),'#fffde5')
 oval(-4,-4,3,2,'#fffbe9');c.restore()
}
function burst(i,x,y,p){
 if(p<=0||p>=1)return
 c.save();c.translate(x,y);c.globalAlpha=1-p*p
 c.lineWidth=U*.012*(1-p)
 oval(0,0,U*(.04+.2*p),U*(.04+.2*p),'#fffadc18',0,'#fff8cd')
 for(let j=0;j<14;j++){
  let a=j*2*pi/14,d=U*((s.e?.critical?.104:.03)+(.15+.1*(j%2))*Math.sqrt(p))
  mote(i,d*Math.cos(a),d*Math.sin(a),U*(s.e?.critical?.59:1)*(1-p)*(.019+.014*(j%3)),a+p*3)
 }
 c.restore()
}
function actor(o,x,y,rot=0,size=1,flash=false){
 c.save();c.translate(x,y);c.rotate(rot);if(flash)c.filter='brightness(1.85)'
 pet(o.i,0,0,o.r*size,o.flip,clock+o.i,o.flip?'base':'owned',o.flip?s.e.wild.form:0);c.restore()
}
function clash(a,b,t,back){
 let i=a.i,j=b.i,dir=back?-1:1
 let p=unit((t-.19)/.43),q=unit((t-.62)/.54),wind=Math.sin(pi*unit(t/.19)),wave=Math.sin(pi*p)
 let depth=ease(p)*(1-ease(q)),dx=b.x-a.x-dir*(a.r+b.r)*.52,dy=b.y-a.y
 let x=a.x+dx*depth-dir*U*.045*wind,y=a.y+dy*depth+U*.02*wind
 let rot=0,arc=0
 switch(i>=10?reactions[i-10]:i){
  case 0:arc=.105*wave;rot=.26*Math.sin(2*pi*p);break
  case 1:arc=.14*Math.abs(Math.sin(2*pi*p));rot=-.17*wave;break
  case 2:arc=.08*wave;rot=-3*pi*ease(p);break
  case 3:x-=dir*U*.09*wave;rot=-.28*wind+.22*depth;break
  case 4:arc=.04*wave;rot=.36*depth;break
  case 5:arc=.24*wave;rot=-.45*wave+.45*depth;break
  case 6:rot=2*pi*ease(p);arc=.025*wave;break
  case 7:arc=.105*Math.sin(2*pi*p);rot=.4*Math.sin(2*pi*p);break
  case 8:arc=-.08*wave;rot=-.12*depth;break
  case 9:arc=.05*Math.sin(4*pi*p);rot=.25*Math.sin(4*pi*p);break
 }
 y-=U*(arc+.055*Math.sin(pi*q))
 let kick=Math.sin(pi*Math.sqrt(q)),shake=Math.sin(5*pi*q)*(1-q)
 let rx=0,ry=0,lean=0
 switch(j>=10?reactions[j-10]:j){
  case 0:rx=.067*kick;ry=.043*kick;lean=.24*shake;break
  case 1:ry=.11*kick;lean=-.28*kick;break
  case 2:rx=.052*kick;ry=.08*kick;lean=-.62*kick;break
  case 3:rx=.026*shake;lean=.16*kick;break
  case 4:rx=.04*kick;ry=.04*kick;lean=.45*kick;break
  case 5:ry=-.063*kick;lean=.36*shake;break
  case 6:rx=.04*kick;lean=.32*shake;break
  case 7:rx=.044*shake;ry=.06*kick;lean=-.35*shake;break
  case 8:rx=.074*kick;lean=.14*shake;break
  case 9:rx=.044*kick;ry=.052*shake;lean=.77*kick;break
 }
 for(let o of [a,b])oval(o.x,o.y+o.r*.66,o.r*.7,o.r*.13,'#132e4455')
 if(p>0&&q===0)for(let k=1;k<=8;k++){
  c.save();c.globalAlpha=(9-k)/10
  mote(i,x-dir*U*k*.037,y+U*(.019*k+.038*Math.sin(k+p*8)),U*.034,p*5+k);c.restore()
 }
  c.save()
  if(i===11&&q>0&&q<.55)c.filter='grayscale(1) contrast(2) drop-shadow(1px 1px 0 white)'
  actor(b,b.x+dir*U*(rx+.027*kick),b.y-U*ry,dir*lean,1,q>0&&q<.18&&i!==11)
  c.restore()
 actor(a,x,y,dir*rot)
  signature(a,b,p,q,x,y)
 burst(i,b.x-dir*b.r*.5,b.y,q*1.35)
 if(!back&&stage(i)>0&&q>0&&q<1){
  c.save();c.globalAlpha=1-q
  for(let n=0;n<stage(i)*8;n++){
   let theta=n*pi/4+q*1.6,dist=U*(.05+q*.26)*(n<8?1:.65)
   mote(n<8?9:i,b.x+dist*Math.cos(theta),b.y+dist*Math.sin(theta),U*.024,theta)
  }
  c.restore()
 }





}
function capsule(x,y,r,angle){
 c.save();c.translate(x,y);c.rotate(angle);c.scale(r/50,r/50);c.lineWidth=3
 const shell=c.createRadialGradient(-17,-24,2,0,0,50)
 ;['#efffff','#53ffdb','#128f9a','#112642'].forEach((v,i)=>shell.addColorStop(i/3,v))
 oval(0,0,49,49,shell,0,'#ffe7a3')
 path('M-47 10Q0 47 47 10Q37 48 0 49Q-38 47 -47 10Z','#103b54','#e9b760')
 path('M-49 -7Q0 11 49 -7L49 6Q0 24 -49 6Z','#163344','#ffda83')
 oval(0,6,20,20,'#174661',0,'#ffe49b')
 path('M0 -10L5 1L16 6L5 10L0 22L-5 10L-16 6L-5 1Z','#fff5ab')
 oval(-18,-29,12,5,'#ffffffac',-.48);c.restore()
}
function shimmer(x,y,r,color){
 c.save();c.translate(x,y);c.scale(r,r);path('M0 -1 Q.09 -.12 .82 0 Q.1 .09 0 1 Q-.09 .1 -.82 0 Q-.09 -.1 0 -1Z',color);c.restore()
}
function radiance(x,y,r,color){
 if(r<=0)return
 let g=c.createRadialGradient(x,y,0,x,y,r)
 g.addColorStop(0,'white');g.addColorStop(.25,color);g.addColorStop(1,'#fff8cb00')
 oval(x,y,r,r,g)
}
function capture(o,t){
 const p=unit(t/.65),q=unit((t-.65)/.72),drop=unit((t-1.37)/.66),r=U*.058
 const x=o.x,y=o.y,foot=y+o.r*.71
 const pos=k=>[W*.37+(x-W*.37)*k,H*1.17+(y-H*1.17)*k-U*.43*Math.sin(pi*k)]
 const end=unit((t-3.92)/.98),won=s.e.caught
 const beats=unit((t-2.12)/1.8)*3,local=unit((beats%1)/.79)
 const turn=.52*Math.sin(2*pi*local)*Math.sin(pi*local)
 const bx=pos(p)[0]-r*.7*Math.sin(pi*q)+turn*r
 const fall=drop<.65?(drop/.65)**2:1-.23*Math.abs(Math.sin((drop-.65)*pi/.175))*(1-drop)/.35
 const by=pos(p)[1]+(foot-y-r)*fall-r*.86*Math.sin(pi*q)
 const open=!won&&end>0
 oval(x,foot,r*(2.1-1.17*q+(open?end:0)),r*.24,'#132e4455')
 if(q<1){
  c.save()
  if(q>0)c.filter='brightness('+(1+q*8)+') saturate('+(1-q)+')'
  actor(o,x,y-.044*U*Math.sin(pi*q),0,1-ease(q))
  c.restore()
 }
 if(p<1)for(let j=1;j<15;j++){
  const [tx,ty]=pos(Math.max(0,p-j*.013));oval(tx,ty,r*(1-j/15),r*(1-j/15),'#ffed9488')
 }
 if(q>0&&q<1){
  radiance(x,y,o.r*1.65*Math.sin(pi*q),'#8cfff8')
  for(let k=0;k<36;k++){
   const a=2.4*k+q*5,d=o.r*(1-q)*(.5+k%7*.13)
   shimmer(bx+d*Math.cos(a),by+d*Math.sin(a),r*.22*Math.sin(pi*q),'#edffff')
  }
 }
 if(open){
  const f=ease(unit(end*3.3))
  c.save();c.globalAlpha=1-unit((end-.42)*2.1)
  for(let sign of [-1,1]){
   c.save();c.translate(x+sign*r*.85*f,by+sign*r*f);c.rotate(-sign*f*.9)
   c.beginPath();c.rect(-2*r,0,4*r,sign*2*r);c.clip();capsule(0,0,r,0);c.restore()
  }
  c.restore()
  radiance(x,by,U*.23*Math.sin(pi*unit(end*1.6)),'#6effff')
  let leap=unit((end-.08)/.85)
  if(leap)actor(o,x-U*.06*Math.sin(pi*leap),by+(y-by)*leap-U*.19*Math.sin(pi*leap),-.23*Math.sin(2*pi*leap),ease(unit(leap*2.4)),leap<.2)
 }else{
  capsule(bx,by,r*(2.45-1.45*p),p*4*pi+turn)
  if(beats>0&&beats<3)radiance(bx,by,r*.68*Math.sin(pi*local),'#ffe47c')
  if(won&&end>0){
   radiance(x,by,U*.17*Math.sin(pi*end),'#ffc536')
   for(let n=0;n<28;n++){
    const a=2.4*n,d=U*(.09+n%6*.026)*(1-(1-end)**3)
    const sx=x+d*Math.cos(a),sy=by+d*Math.sin(a)-U*.06*end
    const size=U*(n%4?.016:.04)*Math.sin(pi*Math.sqrt(end))
    shimmer(sx,sy,size,'#ffb313');shimmer(sx,sy,size*.69,'#ffffbc')
   }
  }
 }
}
function ballCamera(t){
 const f=reduceMotion.matches?0:ease(unit((t-.36)/1.4))*(s.e.caught?1:1-ease(unit((t-4.15)/.74)))
 c.save();c.translate(-W*.988*f,-H*.205*f);c.scale(1+f,1+f)
}
function ceremony(v,unlock){
 if(!unlock)return growthShow(v)
 const i=unlock?v.i:v.ally
 const box=document.createElement('div')
 box.className='celebrate'+(unlock?' discovery':'')
 const gains=['血量上限','攻擊','防禦'].map((name,j)=>'<span>'+name+' <b>+0</b></span>').join('')
 box.innerHTML='<div class="beam"></div><div class="glory">'+
 '<div class="laurel">✦　'+(unlock?'圖鑑解鎖':v.evolved?'升級進化':'精靈升級')+'　✦</div>'+
 ''+portrait(i)+'<h2>'+titleOf(i)+'</h2>'+
 (unlock?'<div>首次捕捉　·　No. '+dexLabel(i)+'</div>':'<div>Lv. '+v.fromLv+'　→　Lv. '+profile(i).lv+'</div><div class="rise">'+gains+'</div>')+'</div>'
 ui.style.visibility='hidden'
 document.body.append(box)
 const start=performance.now()
 function tick(ms){
  const f=reduceMotion.matches?1:unit((ms-start-440)/760)
  box.querySelectorAll('b').forEach((b,j)=>b.textContent='+'+Math.round(ease(f)*v.gains[j]))
  if(f<1&&box.isConnected)requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick)
 function dismiss(){if(box.isConnected){box.remove();ui.style.visibility=''}}
 box.onclick=dismiss
 setTimeout(dismiss,unlock?2350:2850)
}


















const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)')
function strokeFX(points,color,width){
 c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y))
 c.strokeStyle=color;c.lineWidth=width;c.lineJoin=c.lineCap='round';c.stroke()
}
function caption(str,x,y,size,color='#fff3c0',width=W*.86){
 c.save();c.font='900 '+size+'px system-ui';c.textAlign='center';c.textBaseline='middle'
 c.lineJoin='round';c.strokeStyle='#092535';c.lineWidth=size*.16;c.strokeText(str,x,y,width)
 c.fillStyle=color;c.fillText(str,x,y,width);c.restore()
}
function signature(a,b,p,q,x,y){
 if(p<=0||q>=1||reduceMotion.matches)return
 const i=a.i,dir=a.flip?-1:1,stageNo=a.flip?s.e.wild.form:stage(i)
 const R=b.r*(1+.095*stageNo),t=p+q,col=styles[i][1],rain=['#ff6664','#ffad35','#fff287','#64ffb6','#6edcff','#ad9cff','#ff8bef']
 const X=(x-b.x)*dir/R,Y=(y-b.y)/R
 c.save();c.translate(b.x,b.y);c.scale(dir*R,R);c.globalAlpha=unit(p*5)*(1-ease(unit((q-.34)/.66)))
 c.lineWidth=.017;c.shadowBlur=6;c.shadowColor=col
 const line=(pts,tint=col,w=.04)=>strokeFX(pts,tint,w)
 const loop=(n,fn)=>{for(let k=0;k<n;k++)fn(k,k*2*pi/n)}
 const point=(u,v)=>[Math.cos(u)*v,Math.sin(u)*v]
 switch(i){
 case 0:
  loop(7,k=>{
   const z=unit(p*1.6-k*.1),u=(a.x-b.x)*dir/R*(1-z),v=(a.y-b.y)/R*(1-z)+(k-3)*.25*Math.sin(pi*z)-.52*q
   line([[u-.54,v+.21],[u,v]],'#bdff89',.052);mote(0,u,v,.23,-.48+q*5)
  });break
 case 1:
  loop(16,(k,u)=>{const r=.82+.24*Math.sin(t*9+k);mote(i,Math.cos(u+t*5)*r,.65*Math.sin(u+t*5)+(1-p)*(i?.63:-1),.13+.04*Math.cos(k),u+t*6)})
  break
 case 2:
  for(let k=1;k<=3;k++){c.save();c.globalAlpha*=.26;c.filter='brightness(1.4)';pet(i,X-k*.4,Y+k*.15,a.r/R,false,0,'base',stageNo);c.restore()}
  c.rotate(-1+t);mote(2,.3,0,.96,-.4);break
 case 3:
  c.save();c.translate(X+.68,Y);c.rotate(-.32)
  path('M-.72 -.28L.08 -.42L.38 -.21L.33 .34L-.66 .29Z','#249ddd','#d6fcff')
  loop(4,k=>{const yy=-.32+k*.2;oval(.29,yy,.19,.125,'#83edff',0,'white');shimmer(.36,yy,.084,'white')})
  oval(-.02,.21,.28,.133,'#4dcfff',.4,'white');c.restore()
  loop(6,k=>{let u=k*.31-.8,h=unit((t-.78-k*.04)*6)*(1+.48*Math.cos(k*3));c.save();c.translate(u,.73);c.scale(.19,Math.max(.001,h));path('M-1 0L0 -1L1 0Z','#46cfff');path('M0 -1L.78 0H.15Z','#ddffff');c.restore()});break
 case 4:
  loop(2,k=>{const pts=[];for(let j=0;j<45*unit((t-.4)*1.35);j++){const u=j*.26+pi*k;pts.push([.72*Math.cos(u),.8-j*.037]);if(j%7===0)mote(0,...pts.at(-1),.16,u)}
  line(pts,'#167044',.086);line(pts,'#adfb6c',.034)});break
 case 5:
  loop(14,k=>mote(5,X-k*.09,Y-k*.094+.18*Math.sin(k+t*22),.43-k*.02,.72));radiance(X,Y,.55,'#ff941b');break
 case 6:
  mote(6,0,-2.8+2.8*unit(p)**3-.54*Math.sin(pi*q),.83,t*.4);break
 case 7:
  loop(11,(k,u)=>{const z=unit((1.42+.02*k-t)*6),r=.12+.17*(k%3)/2,xx=.8*Math.cos(u+t),yy=.65*Math.sin(u+t)-q
   oval(xx,yy,r*z,r*z,'#8beaff60',0,'#f7fdff');shimmer(xx-.07,yy-.08,.07*z,'white')});break
 case 8:
  c.translate(X+.1,Y+.32);path('M-1.7 .25Q-.9 .18 -.3 -.58Q.56 -1.5 .92 -.38Q.42 -.73 .48 -.22Q.62 .32 1.25 .48H-1.7Z','#199ddaee','#b2fcff')
  loop(16,k=>oval(k*.16-1.3,.33+.08*Math.sin(k+t*20),.13,.09,'#d5ffff'));break
 case 9:
  loop(12,k=>{const v=((t*1.6+k*.391)%1)*3-2,u=(k%5-2)*.3+.39*v;line([[u-.35,v-.88],[u,v]],'#ffda7088',.05);mote(9,u,v,.15,t*4)});break
 case 10:
  loop(14,(k,u)=>{const r=(.28+q)*(.7+.45*Math.sin(k*3));line([[0,0],point(u,r)],'#312580',.06);oval(...point(u,r),.08+k%3*.044,.11,'#43329a')});break
 case 11:
  loop(14,(k,u)=>mote(11,...point(u,.52+q*.8),.084,u+t*7));break
 case 12:
  loop(22,k=>{const z=(k/22+t)%1;mote(12,(.22+z)*Math.sin(19*z-t*12),.84-z*1.94,.125,z*12)});break
 case 13:
  mote(13,X,Y-.6,.43,0)
  loop(8,(k,u)=>{c.save();c.translate(...point(u+t,.85));c.scale(dir,1);caption('△∑π∞√βαθ'[k],0,0,.3,'#fff49d',1);c.restore()});break
 case 14:
  loop(3,k=>{c.save();c.translate(k*.32-.45,.2-k*.18);c.scale(unit(t*1.6)*.92,1);path('M-.9 .72Q-.45 .04 .78 -.74Q-.2 .12 -.9 .72','#ffffff');c.restore()});break
 case 15:
  loop(7,k=>{const v=unit(t*1.55-k*.11),xx=(a.x-b.x)*dir/R*(1-v),yy=(a.y-b.y)/R*(1-v)-Math.sin(pi*v)*(.52+.16*k)
  oval(xx,yy,.165,.165,rain[k],0,'#fff');oval(xx-.05,yy-.06,.045,.04,'white')});break
 case 16:
  c.translate(-1,.16);c.rotate(-1.45*(1-p)+.15-.65*q);c.fillStyle='#ffd76e';c.fillRect(0,-.3,2.16,.4)
  loop(21,k=>line([[.05+k*.1,-.29],[.05+k*.1,k%5?-.18:-.06]],'#633711',.02));break
 case 17:{
  const pts=[];loop(5,(k,u)=>pts.push(point(u*2+t,.9)));pts.push(pts[0]);line(pts,'#a8dfff',.03);pts.forEach(v=>shimmer(...v,.18,'white'));break}
 case 18:
  c.save();c.translate(X,Y-.58);c.scale(dir,1);mote(13,0,0,.79,0);caption('a² + b²',0,0,.22,'white',1.2);c.restore()
  loop(6,(k,u)=>{c.save();c.translate(...point(u+t*3,.84));c.scale(dir,1);caption(['πr²','∠A','√2','x²','½','∑'][k],0,0,.23,'#fff3a4',.62);c.restore()});break
 case 19:
  loop(2,k=>{const pts=Array.from({length:4},(_,j)=>point(t*2+pi*k+j*2*pi/3,.59).map((v,d)=>v+(d?Y:X)));line(pts,col,.032)})
  line([[X,Y],[-.9,0]],'white',.09)
  loop(7,k=>line([[-.9,0],[1.45,(k-3)*.38]],rain[k],.064))
  c.translate(-.9,0);c.lineWidth=.025;path('M0 -.58L.53 .34H-.53Z','#dcffff9c','#fff');break
case 20:
  loop(5,k=>{
   const z=unit((t-.57-k*.066)*4),xx=(k-2)*.41,yy=.76-z*(.56+.45*(k%2))
   if(z){line([[xx,.76],[xx,yy]],'#ffe8bb',.11);mote(20,xx,yy,.34*z,xx*.3)}
  })
  loop(9,(k,u)=>oval(Math.cos(u)*q,Math.sin(u)*q-q,.046,.046,'#fff799'));break
 case 21:
  loop(7,(k,u)=>{
   const xx=k?.64*Math.cos(k*pi/3):0,yy=k?.64*Math.sin(k*pi/3):0
   const pts=Array.from({length:7},(_,j)=>[xx+.37*Math.cos(j*pi/3+.524),yy+.37*Math.sin(j*pi/3+.524)])
   line(pts,'#ff9e2088',.1);line(pts,'#fff8a2',.028)
  })
  mote(i,X+.54,Y-.26,.41,0);break
 case 22:
  loop(9,(k,u)=>{
   c.save();c.translate(0,.45);c.rotate(u+t*.7);c.scale(1,unit(t*1.15))
   path('M0 0Q-.46 -.43 0 -1.18Q.44 -.46 0 0','#ff92bd96','#fff9ef');c.restore()
  });radiance(0,.45,.44,'#ff98bb');break
 case 23:
  loop(4,k=>{
   const pts=Array.from({length:24},(_,j)=>[X+.4-j*.14,Y+k*.16-.4+.22*Math.sin(j*.35+t*9+k)])
   line(pts,['#33f7db','#7abaef','#e5a4ff','#fcffb3'][k],.092)
   shimmer(...pts[4+k*3],.22,'white')
  });break
 case 24:
  loop(3,k=>{
   const y=k*.31-.32,z=unit(t*2.6-1.12-k*.18)
   const pts=[[-1,y+.81],[-1+.79*z,y+.81-.99*z],[-1+1.93*z,y+.81-1.58*z]]
   line(pts,'#ed3e21',.15);line(pts,'#fff095',.06);mote(5,...pts[2],.22,-.79)
  });break
 case 25:
  loop(3,k=>{
   const dx=.78*unit(t*2-k*.22),yy=Y+(k-1)*.28
   line([[X-.57,yy],[X+dx,yy]],'#ffe07a',.15)
   mote(i,X+dx,yy,.26,0)
  })
  loop(6,(k,u)=>line([[0,0],point(u,.5*q),point(u+.2,1.5*q)],'#142f46',.045));break
 case 26:
  loop(4,k=>{
   const z=(t*1.4+k*.25)%1
   oval(X+.48+z*1.43,Y,.04+.32*z,.12+z,'#ffdf6814',0,'#fff3a0')
  })
  mote(i,X+.54,Y,.4,.32*Math.sin(t*24));break
 case 27:
  loop(3,k=>{
   const pts=Array.from({length:2+Math.floor(19*unit(t*1.8-k*.21))},(_,j)=>[-1+j*.099,.55-k*.41+.33*Math.sin(j*.33+k+t*3)])
   line(pts,'#34132a',.14);line(pts,col,.044);mote(i,...pts.at(-1),.23,0)
  });break
 case 28:
  loop(3,k=>{
   const z=(t+k/3)%1
   c.beginPath();c.arc(X,Y,2.3*z,-.94,.94);c.lineWidth=.019+.048*(1-z);c.strokeStyle='#f7cbff';c.stroke()
  })
  loop(6,(k,u)=>{const v=point(u+t,.88);line([v,point(u+t+2.094,.88)],col,.026);shimmer(...v,.15,'white')});break
 case 29:
  loop(2,k=>{
   c.save();c.scale(1,k?-1:1);c.rotate(-.37+.61*q)
   path('M.97 0Q-.43 -.15 -1.22 -1.23Q-.92 -.23 .97 0','#b9faff','#fff')
   loop(5,j=>mote(29,-.84+j*.32,-.96+j*.19,.17,t));c.restore()
  });break
 case 30:
  loop(7,k=>{const h=unit((t-.56-k*.06)*5)*(.73+.34*Math.sin(k*4))
   c.save();c.translate((k-3)*.35,.75);c.scale(.23,h);path('M-1 0L-.7 -1.13L0 -1.52L1 -.93V0Z','#884e39','#ffce78');path('M0 -1.52L1 -.93L.2 -.61Z','#ffcb60');c.restore()
  });break
 case 31:
  loop(3,k=>{const pts=Array.from({length:4},(_,j)=>point(t*2+k*1.1+j*2*pi/3,.66+k*.24));line(pts,k===1?'white':col,.036)})
  line([[X,Y],[0,0]],col,.19);line([[X,Y],[0,0]],'white',.065);break

 }
 c.restore()
}
function strikeCamera(t){
 const z=reduceMotion.matches?0:.08*ease(unit(t/.52))*(1-ease(unit((t-.76)/.48)))
 const j=z*U*.1*Math.sin(t*105)*unit((t-.62)*100)*unit((.89-t)/.2)
 c.save();c.translate(-W*z/2+j,-H*z/2-j*.52);c.scale(1+z,1+z)
 return t<.62?t:Math.max(.62,t-.08)
}
function impactHUD(b,t,back,critical){
 const v=s.e,d=critical?1.03:.62,p=unit((t-d)/.47),max=back?power(b.i)[0]:v.wild.max
 const now=back?v.mine:v.hp,prior=Math.min(max,now+v.damage)
 const hp=Math.round(prior-(prior-now)*ease(p)),width=Math.min(W*.34,U*.42)
 const x=back?W*.22:W*.78,y=back?H*.915:H*.085
 if(!back&&isGiant(v.i)){
  const bar=ui.querySelector('.giantRail')
  if(bar&&Number(bar.getAttribute('aria-valuenow'))!==hp){
   bar.setAttribute('aria-valuenow',hp)
   bar.firstChild.style.width=100*hp/max+'%'
   bar.nextElementSibling.firstChild.textContent=hp
  }
 }
 c.save();c.globalAlpha=unit(t*10)
 if(back||!isGiant(v.i)){
 c.fillStyle='#071931df';c.beginPath();c.roundRect(x-width/2,y-U*.031,width,U*.062,U*.023);c.fill()
 c.fillStyle='#efb747';c.fillRect(x-width*.45,y+U*.009,width*.9*prior/max,U*.011)
 c.fillStyle=hp<max*.26?'#ff765f':'#55edb8';c.fillRect(x-width*.45,y+U*.009,width*.9*hp/max,U*.011)
 caption((back?titleOf(b.i):wildName(v))+'   '+hp+' / '+max,x,y-U*.011,U*.024,'white',width*.9)
 }
 if(t>=d){
  const px=b.x+(back?1:-1)*b.r*.45,py=b.y-b.r*(.48+.37*Math.sin(p*pi))
  if(critical&&!reduceMotion.matches&&p<.7){
   c.save();c.globalAlpha=1-p/.7
   for(let j=0;j<12;j++){
    const u=j*2.4,points=[[px,b.y]]
    for(let k=1;k<=4;k++){let r=k*U*(.049+p*.044),a=u+.13*Math.sin(j+k*2);points.push([px+r*Math.cos(a),b.y+r*Math.sin(a)])}
    strokeFX(points,'#fff8a8',U*.004)
   }c.restore()
  }
  if(!critical)caption((v.critical?'暴擊！ ':'')+'−'+v.damage,px,py,U*(.056+.023*Math.sin(pi*unit(p*3))),'#fff2a9',W*.33)
 }else if(!critical)caption(styles[back?v.i:v.ally][0],W/2,H*.17,U*.048,'#ffefad')
 c.restore()
}

const scenes=[]
const skipScene=document.createElement('button')
skipScene.textContent='跳過 ›'
skipScene.style.cssText='position:fixed;z-index:45;bottom:2%;right:2%;padding:.35em 1em;color:#fff2c7;background:#071a30d9;border:1px solid #f5d883;display:none'
document.body.append(skipScene)
function reel(seconds,paint,evolution=false){
 scenes.push({duration:seconds,paint,time:0,evolution})
 ui.inert=true;ui.style.visibility='hidden';skipScene.style.display=cut?'none':'block'
}
function closeScene(){
 const ended=scenes.shift()
 if(ended?.evolution)sound.evolution(false)
 if(!scenes.length){ui.inert=!!cut;ui.style.visibility='';skipScene.style.display='none'}
}
skipScene.onclick=()=>{if(!cut)closeScene()}
function playScene(dt){
 const k=scenes[0];if(k.evolution&&!k.time&&dt)sound.evolution(true)
 k.time+=dt
 c.save()
 try{k.paint(unit(k.time/k.duration))}finally{c.restore()}
 if(k.time>=k.duration)closeScene()
}
function constellation(p,tint){
 c.fillStyle=grad(0,H,'#071229','#223363','#124760','#040f24');c.fillRect(0,0,W,H)
 for(let k=0;k<94;k++){
  let x=W*((k*.618)%1),y=H*((k*.27+k*k*.012+1-p*.2)%1)
  shimmer(x,y,U*(.002+.005*(1+Math.sin(k+p*12))),k%3?tint:'#fff')
 }
}
function criticalPanel(t,back){
 if(t<.025||t>.75)return
 const e=s.e,i=back?e.i:e.ally,color=styles[i][1],dir=back?-1:1
 const fade=ease(unit((t-.025)/.12))*(1-ease(unit((t-.56)/.19)))
 const band=H*.191,shift=(1-fade)*W*.36
 c.save();c.globalAlpha=fade;c.fillStyle='#020a21ac';c.fillRect(0,0,W,H)
 c.translate(W/2,H*.46);c.rotate(-dir*.095)
 c.save()
 c.beginPath();c.rect(-W,-band,2*W,band*2);c.clip()
 c.fillStyle=grad(-band,band,'#101631',color,'#152447');c.fillRect(-W,-band,W*2,band*2)
 for(let n=0;n<45;n++){
  const dx=dir*W*(((n*.618+t*(1+n%3))%1)*1.7-.92),y=band*Math.sin(17*n)
  strokeFX([[dx,y],[dx+dir*W*(.08+n%5*.045),y]],n%3?'#fff7c354':'#ffffffad',1+n%4)
 }
 const r=Math.min(H*.54,W*.315),px=-dir*(W*.208+shift)
 const faceY=[.1,.28,.16,.47,.36,.24,.1,.1,.3,.14,.24,.24,.12,.16,.2,.23,.28,.2,.18,.28,.13,.25,.16,.35,.17,.32,.32,.21,.18,.2,.21,.2][i]
 pet(i,px,r*faceY,r*(1+t*.14),back,0,back?'base':'owned',back?e.wild.form:0)
 const shade=c.createLinearGradient(-dir*W*.16,0,dir*W*.38,0)
 shade.addColorStop(0,'#06132900');shade.addColorStop(.45,'#061329e8');shade.addColorStop(1,'#061329')
 c.fillStyle=shade;c.fillRect(-W,-band,W*2,2*band)
 const tx=dir*(W*.222+shift)
 caption(back?wildName(e):titleOf(i),tx,-band*.43,U*.052,'#fff4c8',W*.36)
 caption(styles[i][0],tx,band*.23,U*.102,'#ffdb65',W*.41)
 c.restore()
 for(const k of [-1,1]){
  strokeFX([[-W,k*band],[W,k*band]],'#ffda7c',U*.011)
  strokeFX([[-W,k*(band+U*.013)],[W,k*(band+U*.013)]],color,2)
  shimmer(dir*k*W*(t-.36),k*band,U*.079,'#fffce6')
 }
 c.restore()
}
function evolutionScene(v,old){
 const i=v.ally,prior=old?forms[i][old-1]:names[i],next=titleOf(i),col=styles[i][1]
 const still=reduceMotion.matches
 const layers=[old,stage(i)].map(form=>{
  const layer=document.createElement('canvas'),main=c
  layer.width=layer.height=512
  try{
   c=layer.getContext('2d');pet(i,256,267,242,false,0,'base',form)
   c.globalCompositeOperation='source-in';c.fillStyle='white';c.fillRect(0,0,512,512)
  }finally{c=main}
  return layer
 })
 reel(still?1.85:4.5,p=>{
  if(still)p=1
  const x=W/2,y=H*.403,r=Math.min(U*.24,W*.261),after=p>=.56
  const f=unit((p-.56)/.2),charge=ease(unit((p-.16)/.36)),pulse=Math.sin(pi*unit((p-.47)/.2))
  constellation(p,col)
  c.save();c.translate(x,y)
  const halo=c.createRadialGradient(0,0,0,0,0,r*2)
  halo.addColorStop(0,col);halo.addColorStop(1,col+'00');c.fillStyle=halo;c.globalAlpha=.54
  c.fillRect(-2*r,-2*r,4*r,4*r);c.restore()
  c.save();c.translate(x,y+r*.92);c.scale(1,.24)
  c.rotate(p*3+charge);c.lineWidth=U*.005
  for(const n of [1,1.29,1.36])oval(0,0,r*n,r*n,'#42eaff12',0,'#ffe29a')
  for(let j=0;j<12;j++){
   c.rotate(pi/6);shimmer(r*1.146,0,r*.138,'#fff2a5')
   strokeFX([[r,0],[-r*.5,r*.866]],'#ffe8a9',U*.004)
  }
  c.restore()
  const size=r*(1-.15*charge*(1-f)+.24*Math.sin(pi*f)),cy=y-.075*r*Math.sin(pi*p)
  const morph=p>=.27&&p<.56
  const index=after||morph&&Math.sin((p-.27)*49)>0?1:0
  const white=ease(unit((p-.17)/.11))*(1-ease(unit((p-.56)/.095)))
  if(white<1)pet(i,x,cy,size,false,0,'base',index?stage(i):old)
  if(white>0){
   c.save();c.globalAlpha=white;c.shadowColor=col;c.shadowBlur=22
   c.drawImage(layers[index],x-size*256/242,cy-size*267/242,size*512/242,size*512/242);c.restore()
  }
  for(let j=0;j<54;j++){
   const a=j*2.4+p*(after?.6:3),z=(j*.71357)%1
   const d=r*(after?(.42+ease(f)*(.9+z*1.5)):(.38+(1-charge)*(1+z*1.81)))
   shimmer(x+d*Math.cos(a),y+d*Math.sin(a)*.82,U*(.006+.019*z)*(1+1.3*pulse),j%3?'#ffec99':'white')
  }
  radiance(x,y,U*.86*pulse,'#fff8d4')
  caption(after?'✦　進化成功　✦':p<.22?prior+' 開始發光了！':'精靈進化中',x,H*.093,U*.06,'#ffe397')
  if(!after)return
  caption(prior+'  →  '+next,x,H*.728,U*.054,'#fff4cb')
  caption('Lv. '+v.fromLv+'   →   Lv. '+profile(i).lv,x,H*.784,U*.036,'#a6ebff')
  const width=Math.min(W*.22,U*.354)
  ;['血量上限','攻擊','防禦'].forEach((label,j)=>{
   const xx=x+(j-1)*width
   c.beginPath();c.roundRect(xx-width*.464,H*.827,width*.928,H*.132,U*.02)
   c.fillStyle='#081830cd';c.fill();c.strokeStyle='#eac778';c.lineWidth=1.5;c.stroke()
   caption(label,xx,H*.861,U*.032,'#fffbe7',width*.83)
   caption('+'+Math.round(v.gains[j]*ease(f)),xx,H*.919,U*.049,'#ffda74')
  })
 },!still)
}

function growthShow(v){
 if(v.evolved)return evolutionScene(v,v.fromLv>=10?1:0)
 sound.effect('growth')
 const i=v.ally
 const still=reduceMotion.matches
 reel(still?1.65:2.55,p=>{
  if(still)p=1
  const x=W/2,y=H*.393,r=Math.min(U*.238,W*.275),reveal=.21
  const f=ease(unit((p-reveal)/.19)),shine=Math.sin(pi*unit((p-reveal+.13)/.27))
  constellation(p,'#ffdf8a')
  c.save();c.globalCompositeOperation='lighter';c.translate(x,y)
  for(let j=0;j<18;j++){
   c.rotate(pi/9+p*.003);c.fillStyle=j%2?'#ffd37512':'#7cddff0e'
   c.beginPath();c.moveTo(0,0);c.lineTo(H,-H*.063);c.lineTo(H,H*.063);c.fill()
  }c.restore()
  const width=r*(.52+shine+.3*f)
  const beam=c.createLinearGradient(x-width,0,x+width,0)
  ;['#ffbe3a00','#ffc95659','#fff4aecc','#ffc95659','#ffbe3a00'].forEach((s,k)=>beam.addColorStop(k/4,s))
  c.fillStyle=beam;c.fillRect(x-width,0,width*2,H*.69)
  c.lineWidth=2
  for(let n=0;n<3;n++)oval(x,H*.61,r*(.78+n*.22),r*(.12+n*.04),'#ffc15c23',0,'#ffe698ae')
  const floatY=y-r*.11*Math.sin(p*pi)

  c.save();if(shine>.05)c.filter='brightness('+(1+shine*3)+')'
  pet(i,x,floatY,r*(1+.14*Math.sin(f*pi)),false,still?0:p*3,'owned');c.restore()
  radiance(x,y,r*1.68*shine,'#ffefac')
  for(let j=0;j<34;j++){
   let t=j*2.4+p,d=r*(.38+1.76*f)
   shimmer(x+d*Math.cos(t),y+d*Math.sin(t),U*.024*Math.sin(f*pi),'#fff7b5')
  }
  caption('精靈升級！',x,H*.103,U*.059,'#ffe893')
  caption(titleOf(i),x,H*.686,U*.047,'white')
  caption('Lv. '+v.fromLv+'   →   Lv. '+profile(i).lv,x,H*.766,U*.035,'#ffdf84')
  if(p>=reveal)['血量上限','攻擊','防禦'].forEach((label,j)=>{
   const xx=x+(j-1)*Math.min(.28*W,.31*U)
   caption(label,xx,H*.837,U*.03,'#cbf8ff')
   caption('+'+Math.round(v.gains[j]*f),xx,H*.902,U*.052,'#ffe283')
  })
 })
}
function battlePositions(e){
const ally={i:e.ally,x:W*.155,y:H*.705,r:Math.min(U*.181,W*.144),flip:false}
const wild={i:e.i,x:W*.826,y:H*.317,r:Math.min(U*.167,W*.162),flip:true}
if(s.area){ally.x=.181*W;ally.y=.765*H-ally.r*.67;wild.y=.466*H-wild.r*.69}
if(isGiant(e.i)){
 const book=e.i===31,wide=W>H
 const space=wide?ui.getBoundingClientRect():{left:0,top:0,width:W,height:H}
 const panel=ui.querySelector('.bubble.a')
 const floor=Math.min(space.top+space.height*.69,panel?panel.getBoundingClientRect().top-5:H)
 const ceiling=ui.querySelector('.giantMeter')?.getBoundingClientRect().bottom??H*.11
 wild.x=space.left+space.width*(wide?.773:.78)
 const d=Math.min(space.width*(wide?.412:.39),(floor-ceiling-5)*(book?1.01:.97))
 wild.r=Math.max(1,d/1.72)
 wild.y=ceiling+(floor-ceiling)*.51
}
return {ally,wild}
}
function launchPartner(o,t){
 const {x,y,r,i}=o
 const k=unit(t/.51),flash=unit((t-.48)/.28),appear=unit((t-.53)/.38)
 const pos=q=>[x+(W*.46-x)*(1-q),y+(H*1.14-y)*(1-q)-U*1.26*q*(1-q)]
 const [bx,by]=pos(k)
 const radius=U*(.106-.068*k)
 if(t<.58){
  c.save()
  c.globalAlpha=unit((.58-t)/.07)
  c.lineCap='round'
  for(let n=14;n>0;n--){
   const u=Math.max(0,k-n*.013),v=Math.max(0,k-(n-1)*.013)
   c.beginPath();c.moveTo(...pos(u));c.lineTo(...pos(v))
   c.strokeStyle='rgba(107,255,225,'+(.68*(1-n/15))+')'
   c.lineWidth=radius*(1-n/15)*.82;c.stroke()
   if(n%3===0){const [a,b]=pos(u);shimmer(a,b+Math.sin(n*7+k*5)*radius*.6,radius*.14,'#ffe993')}
  }
  c.shadowColor='#76fbe4';c.shadowBlur=U*.025
  capsule(bx,by,radius*(1-ease(unit((t-.51)/.07))),-k*2*pi)
  c.restore()
 }
 const scale=ease(appear)+.1*Math.sin(pi*unit((appear-.5)*2))
 if(appear>0){
  oval(x,y+r*.66,r*.7*scale,r*.13*scale,'#132e4455')
  c.save()
  if(appear<.56)c.filter='brightness(2.6)'
  pet(i,x,y+r*.64*(1-scale),r*scale,false,clock+i,'owned')
  c.restore()
 }
 if(flash>0&&flash<1)radiance(x,y,r*1.36*Math.sin(pi*flash),'#59eaca')
 if(t>.51){
  const p=unit((t-.51)/.49)
  c.save();c.globalAlpha=1-p;c.lineWidth=U*.006
  oval(x,y+r*.65,r*(.24+ease(p)),r*.23*ease(p),'transparent',0,'#ffec9b')
  for(let j=0;j<13;j++){
   const a=j*2.4,d=r*(.14+ease(p)*(1+j%3*.13))
   shimmer(x+d*Math.cos(a),y+d*Math.sin(a),U*.021,j%2?'#ffe4a0':'#93fff2')
  }
  c.restore()
 }
}

function versus(){
 const m=s.match,still=reduceMotion.matches
 reel(still?1.2:2.45,p=>{
  if(still)p=.65
  constellation(p,'#93ebff')
  const slide=1-ease(unit(p/.27)),size=U*.062
  for(let side of [-1,1]){
   const foe=side>0,x=W*(.5+side*(.266+slide*.64)),img=eventImages[m.id]
   const h=Math.min(H*(m.id===3?.58:.5),W*.38*img.height/img.width),w=h*img.width/img.height
   c.save();c.translate(x,H*.43);c.rotate(.11)
   c.fillStyle=foe?'#8c394dad':'#087e80c7';c.fillRect(-W*.21,-H,W*.42,H*2)
   c.fillStyle='#f7d178';c.fillRect(-side*W*.21,-H,3,H*2);c.restore()
   if(foe)c.drawImage(img,x-w/2,H*(m.id===3?.651:.64)-h,w,h)
   else{
    const hero=heroArt[s.hero],height=Math.min(H*.56,W*.34*hero.height/hero.width),width=height*hero.width/hero.height
    c.drawImage(hero,x-width/2,H*.64-height,width,height)
   }
   caption(foe?coaches[m.id]:student.name,x,H*.69,U*.041,'#fff0bb',W*.4)
   m.players.forEach((id,j)=>{
    const f=m.foes[j],cx=x+(j-(m.players.length-1)/2)*size*2.18
    c.lineWidth=2;oval(cx,H*.805,size,size,'#082434',0,'#ffd782')
    pet(foe?f.i:id,cx,H*.805,size*.91,foe,0,foe?'base':'owned',f.wild.form)
   })
  }
  caption(m.players.length+' 對 '+m.players.length+'　訓練師挑戰',W*.5,H*.074,U*.044)
  if(p>.18){
   radiance(W*.5,H*.435,U*.22*Math.sin(pi*unit((p-.18)/.36)),'#ffcf63')
   caption('VS',W*.5,H*.43,U*(.12+.05*Math.sin(pi*unit((p-.18)/.24))),'#ffdc57',W*.24)
  }
  caption(greetings[m.id],W*.5,H*.93,U*.033,'#ffefc9',W*.69)
 })
}
function sendOut(side,recall=false){
 if(reduceMotion.matches)return
 const m=s.match,e=s.e
 const last=m&&!recall&&((side===1?m.b:m.a)===m.players.length-1)
 const throwMine=side<=0&&!recall
 let thrown=false,opened=false
 reel(recall?.72:last?1.45:throwMine?1.21:1.05,p=>{
  landscape(clock,true)
  const t=recall?1-p:p
  const {ally,wild}=battlePositions(e)
  if(throwMine&&!cut&&!thrown){sound.effect('throw',.82);thrown=true}
  if(throwMine&&!opened&&t>=.51){sound.effect('growth',.46);opened=true}
  for(const d of [-1,1]){
   const foe=d===1,{x,y,r,i:id}=foe?wild:ally
   if(!foe&&throwMine){launchPartner(ally,t);continue}
   const active=side===0||d===side,spawn=active?ease(unit((t-.44)/.47)):1
   oval(x,y+r*.66,r*.7*spawn,r*.13*spawn,'#132e4455')
   if(spawn>0){
    c.save();if(spawn<.82)c.filter='brightness(3)'
    pet(id,x,y,r*spawn,foe,clock,foe?'base':'owned',e.wild.form);c.restore()
   }
   if(!active)continue
   if(!foe){
    radiance(x,y,r*Math.sin(pi*unit((t-.34)/.5)),'#74f8f1')
    if(t<.53)capsule(x,y,U*.045*unit(t/.16)*unit((.53-t)/.13),0)
    continue
   }
   const k=unit(t/.46),coach=eventImages[m.id]
   const ch=U*(m.id===3?.46:.39),cw=ch*coach.width/coach.height
   const cx=x-Math.min(W*.16,U*.19),cy=H*(m.id===3?.32:.28)
   if(t<.54){
    c.save();c.globalAlpha=unit((.54-t)/.21)
    c.translate(cx+d*U*.08*ease(k),cy);c.rotate(d*.13*Math.sin(pi*k))
    c.drawImage(coach,-cw/2,-ch/2,cw,ch);c.restore()
   }
   const sx=cx+cw*.38,sy=cy-ch*.14
   if(t<.57)capsule(sx+(x-sx)*k,sy+(y-sy)*k-U*.18*Math.sin(k*pi),U*.046*unit((.57-t)/.13),k*6)
   radiance(x,y,r*1.16*Math.sin(pi*unit((t-.34)/.5)),last?'#ffd263':'#74f8f1')
   burst(id,x,y,unit((t-.42)/.55))
  }
  if(m)caption(recall?'回來吧！':side===0?'雙方出戰！':(last?'最後一隻！　':'出戰！　')+(side>0?wildName(e):titleOf(e.ally)),W*.5,H*.112,U*.046,last?'#ffdd57':'white')
 })
}

function draw(ms){
let dt=Math.min(.055,(ms-prev)/1000);prev=ms;if(modal.innerHTML)dt=0;clock+=dt
advanceCut()
if(scenes.length){playScene(cut?0:dt);requestAnimationFrame(draw);return}
if(phase==='walk'&&!cut&&!modal.innerHTML){
 sound.walk(dt);steps+=dt;trail+=dt
 if(trail>=2&&sight===null)sight=planVisit()
  if(sight===-1){
   ui.style.opacity=1-ease(unit(s.area?(trail-2.72)/.67:(trail-5.43)/.5))
   if(trail>=6){ui.style.opacity='';roadEvent()}
  }else if(trail>=6){if(tutor)roadEvent();else transition(roadEvent)}
}
let t=(clock-begin)*((phase==='strike'||phase==='counter')&&(!s.e.critical||reduceMotion.matches)?1.56:1),walk=phase=='walk'||phase=='pause',home=phase=='home',clinic=['clinic','healed'].includes(phase),e=s.e
const drama=(phase==='strike'||phase==='counter')&&e.critical&&!reduceMotion.matches
const actionTime=drama?cinematic(t,phase==='counter'):(phase==='strike'||phase==='counter')?strikeCamera(t):t
if(phase==="fly")ballCamera(t)
if(!clinic)landscape(clock,!(home||walk||phase==='lesson'))
function show(i,x,y,r,flip,jump){oval(x,y+r*.66,r*.7,r*.13,'#132e4455');pet(i,x,y-jump,r,flip,clock+i,flip?'base':'owned',flip?s.e.wild.form:0)}
if(e?.retry||e?.offers){show(e.ally,W*.16,H*.74,Math.min(U*.14,W*.135),false,0)}else if(walk)visitor();else if(clinic)clinicArt();
else if(home){
 const narrow=W<H*.92
 const veil=c.createLinearGradient(0,0,narrow?0:W,narrow?H:0)
 veil.addColorStop(0,'#022a3010');veil.addColorStop(.38,'#03283203');veil.addColorStop(.78,'#082f3999');veil.addColorStop(1,'#042328a8')
 c.fillStyle=veil;c.fillRect(0,0,W,H)
  if(!s.intro)show(s.buddy,narrow?W*.5:W*.341,narrow?H*.231:H*.613,narrow?Math.min(W*.24,H*.168):Math.min(U*.258,W*.225),false,0)
}
else if(!walk&&e){
const {ally,wild}=battlePositions(e)
if(phase==='strike'||phase==='counter'){
 const back=phase==='counter'
sound.cues(actionTime)
  clash(back?wild:ally,back?ally:wild,actionTime,back);c.restore()
  if(drama){critOverlay(t,back);criticalPanel(t,back)}
  impactHUD(back?ally:wild,t,back,drama)
  if(t>=(drama?1.87:1.24)){
   if(s.match&&!(back?e.mine:e.hp))sendOut(back?-1:1,true)
  if(back){phase='review';if(!e.mine)e.win=false;save();render()}
  else if(!e.hp&&s.match)foeDown()
  else if(!e.hp){delete e.pending;e.win=false;reward(e);phase='result';save();render();if(e.up)ceremony(e,false)}
  else if(e.lessonStep===1){
    const {i,wild,ally,mine,hp,area}=e
    s.e={i,wild,ally,mine,hp,area,...practice(2)}
    phase='ask';save();render()
   }
   else round((e.critical?'暴擊！':'命中！')+'敵方 −'+e.damage+' HP')
 }
}else{
  if(!s.match||e.mine) show(ally.i,ally.x,ally.y,ally.r,false,0)
 if(phase==='fly'){sound.cues(t);capture(wild,t);c.restore();if(t>=4.9)finish()}
 else if(phase!=='result'&&(s.match||e.mine||phase!=='review'))show(wild.i,wild.x,wild.y,wild.r,true,0)
}
}
requestAnimationFrame(draw)}
function question(){
let list=bank.filter(b=>s.topics.includes(b.k)&&(!s.mode||s.mode===(b.fill?2:1)))
let fresh=list.filter(b=>!s.recent.includes(b.k+':'+b.id))
if(!fresh.length){s.recent=[];fresh=list.filter(b=>b.k+':'+b.id!==s.last)}
let b=pick(fresh.length?fresh:list)
s.last=b.k+':'+b.id;s.recent.push(s.last);return {...b}}


function figure(n,expanded=false){if(!n)return ''
if(n==8&&!expanded)return '<div class="diagram dataFig" role="button" tabindex="0" aria-label="放大表格" onclick="largeFig(8)" onkeydown="if(event.key===&quot;Enter&quot;||event.key===&quot; &quot;)largeFig(8)">'+figure(8,true)+'</div>'
if(n==8)return '<table><tr><th>性別</th><th>G1</th><th>G2</th><th>G3</th></tr><tr><th>M</th><td>18</td><td>20</td><td>14</td></tr><tr><th>F</th><td>17</td><td>24</td><td>7</td></tr></table>'
return '<button class="diagram" onclick="largeFig('+n+')"><img src="'+pictures[n]+'" alt="題圖，點按放大"></button>'}
function largeFig(n){
 const target=document.activeElement
 modal.innerHTML='<section class="diagramView" role="dialog" aria-modal="true" aria-label="放大題圖"><div class="figureBody">'+(n==8?figure(8,true):'<img src="'+pictures[n]+'" alt="放大的題圖">')+'</div><button class="dark">返回題目</button></section>'
 const back=modal.querySelector('button')
 function dismiss(){modal.innerHTML='';modal.onclick=null;modal.onkeydown=null;target?.focus?.({preventScroll:true})}
 modal.onclick=ev=>{if(ev.target===modal||ev.target===back)dismiss()}
 modal.onkeydown=ev=>{if(ev.key==='Escape')dismiss();if(ev.key==='Tab')ev.preventDefault()}
 back.focus({preventScroll:true})
}
function norm(x){return String(x).normalize('NFKC').toUpperCase().replace(/\s/g,'').replace(/['’‘＇]/g,'′').replace(/[、;，]/g,',').replace(/或是|或者|或|以及|和|與|及/g,',').replace(/平面內部/g,'平面內').replace(/内/g,'內')}
function number(x){let m=x.match(/^([+-]?(?:\d+\.?\d*|\.\d+))(?:\/(\d+))?(%)?$/);return m?+m[1]/+(m[2]??1)/(m[3]?100:1):NaN}
function edges(x){let list=x.split(',').map(z=>{let m=z.match(/[A-D][1′]?/g);return m&&m.length==2&&m.join('')==z?m.sort().join(''):''});return list.sort().join(',')}
function points(x){let tokens=x.match(/\([1-6],[1-6]\)/g);return tokens&&(tokens.join(',')==x||tokens.join('')==x)?tokens.sort().join(''):''}
function grade(e,v){
if(e.k>=2)return extraGrade(e,v)
let x=norm(v),a=norm(e.ans);if(!x)return false
if(e.type=='num'&&!['11.1','11.2','11.3','11.4','11.5','11.6','11.7','16'].includes(e.id)&&x.endsWith('%'))return false
if(e.type=='num')return Math.abs(number(x)-number(a))<1e-9
if(e.type=='edges')return edges(x)==edges(a)
if(e.type=='pairs')return points(x.replace(/^\{(.*)\}$/,'$1'))==points(a)
if(e.type.startsWith('angle'))return x.replace(/度|°/g,'').replace(/3Π\/4/g,'135').replace(/Π\/4/g,'45').replace(/Π\/3/g,'60').split(',').sort().join()==a.replace(/°/g,'').split(',').sort().join()
if(e.type=='rel'&&e.id=='9.4'&&['垂直','異面垂直'].includes(x))return true
if(e.type=='rel')return x.replace(/直線/g,'')==a||e.id=='9.4'&&['異面垂直','異面且垂直','異面並垂直'].includes(x)
if(e.type=='planes'&&['平行或相交或重合','相交或平行或重合'].map(norm).includes(x))return true
if(e.type=='planes')return ['平行,相交','相交,平行','相交,平行,重合','平行,相交,重合'].includes(x.replace(/互相|兩平面/g,''))
if(e.type=='line'&&['平行或在平面內','平行或在α內','平行或包含於平面內','平行或在平面α內','平行或包含於α'].map(norm).includes(x))return true
if(e.type=='line')return ['平行,內','內,平行'].includes(x.replace(/直線|平面|Α|B|位於|在|包含於|包含在|∥/g,t=>t=='∥'?'平行':'').replace(/⊂/g,'內').replace(/,包含$/,',內'))
if(e.type=='sample')return ['分層抽樣','分層隨機抽樣','分层抽样','分层随机抽样'].includes(x)
return ['觀測數據','观测数据','觀察數據'].includes(x)}
function formula(value){
 const text=String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const atom=x=>x.startsWith("√")?"<msqrt><mn>"+x.slice(1)+"</mn></msqrt>":/^[a-zA-Zα]$/.test(x)?"<mi>"+x+"</mi>":x.endsWith("π")?'<mrow>'+(x.length>1?'<mn>'+x.slice(0,-1)+'</mn>':'')+'<mi>π</mi></mrow>':'<mn>'+x+'</mn>'
 return text.replace(/(√\d+|[xyα]|\d*π|\d+(?:\.\d+)?)\s*[\/／]\s*(√\d+|[amn]|\d+|□)|√(\d+(?:\.\d+)?)/g,(_,n,d,r)=>'<math xmlns="http://www.w3.org/1998/Math/MathML" displaystyle="true">'+(r?'<msqrt>'+atom(r)+'</msqrt>':'<mfrac>'+atom(n)+atom(d)+'</mfrac>')+'</math>')
}
function updateMath(){
 let f=$('#response'),out=$('#typeset'),v=f.value.normalize('NFKC')
 if(!v.match(/\d\s*\/|π\s*\/|√\d/)){out.innerHTML='';f.classList.remove('rendered');return}
 out.innerHTML=formula(v.replace(/\/\s*$/,'/□'));f.classList.add('rendered')
}
let draft
function numeric(e){
 draft={n:'',d:'',part:'n',frac:false,percent:false}
 return '<div id="numeric" aria-label="數值答案">'+numericHTML()+'</div>'
}
function numericHTML(){
 const {frac,n,d,part,percent}=draft
 const key=(v,label=v,cls='')=>'<button type="button" class="'+cls+'" data-value="'+v+'" onclick="numberTap(this.dataset.value)">'+label+'</button>'
 const field=(v,title)=>key(v,draft[v]||title,'slot '+(v===part?'chosen ':'')+(draft[v]?'filled':''))
 return '<div class="writing"><div class="switch">'+key('plain','數值',frac?'':'chosen')+key('frac','分數',frac?'chosen':'')+'</div>'+
 (frac?'<div class="stack">'+field('n','分子')+'<div class="rule"></div>'+field('d','分母')+'</div>':'<div class="plain">'+(n||'<small>輸入數值</small>')+(percent?'%':'')+'</div>')+
 '</div><div class="digits">'+Array.from('12345',v=>key(v)).join('')+key('del','⌫','erase')+Array.from('67890',v=>key(v)).join('')+key('clear','清空','erase')+
 (frac?key('move',part==='n'?'填分母 ↓':'填分子 ↑','move'):key('.')+key('%','%',percent?'chosen':''))+key('ok','確定','confirm')+'</div><div id="numMsg" role="status"></div>'
}
function numberTap(v){
 if(phase!=='ask'||!$('#numeric')||modal.innerHTML||cut)return
 let a=draft,msg=''
 if(v==='frac'){
   if(!a.frac){a.frac=true;a.percent=false;a.part=a.n?'d':'n'}
 }else if(v==='plain'){a.frac=false;a.part='n'}
 else if(v==='move')a.part=a.part==='n'?'d':'n'
 else if(v==='n'||v==='d'){if(a.frac)a.part=v}
 else if(v==='clear'){a.n=a.d='';a.part='n';a.percent=false}
 else if(v==='del'){
   if(a.percent)a.percent=false
   else if(a[a.part])a[a.part]=a[a.part].slice(0,-1)
   else if(a.part==='d')a.part='n'
 }else if(v==='%'&&!a.frac&&a.n)a.percent=!a.percent
 else if(v==='.'&&!a.frac&&!a.n.includes('.')&&!a.percent)a.n=(a.n||'0')+'.'
 else if(/^\d$/.test(v)&&!a.percent){
   if(a[a.part].length<12)a[a.part]+=v
   else msg='最多輸入 12 位'
 }else if(v==='ok'){
   if(!a.n){a.part='n';msg=a.frac?'請填分子':'請輸入數值'}
   else if(a.frac&&(!a.d||Number(a.d)===0)){a.part='d';msg=a.d?'分母不能為 0':'請填分母'}
   else {answer(a.n+(a.frac?'/'+a.d:a.percent?'%':''));return}
 }
 $('#numeric').innerHTML=numericHTML()
 $('#numMsg').textContent=msg
}
document.addEventListener('keydown',ev=>{
 if(!$('#numeric')||modal.innerHTML||ev.ctrlKey||ev.metaKey||ev.altKey)return
 const k=ev.key
 if(k==='Enter'&&ev.target.closest('button'))return
 const v=({'/':'frac',ArrowUp:'n',ArrowDown:'d',Backspace:'del',Delete:'clear',Enter:'ok'})[k]||(/^[0-9.%]$/.test(k)?k:null)
 if(v){ev.preventDefault();numberTap(v)}
})
function bankOptions(e){
 const multi=e.type==='multi'
 const choices=e.opts.map((v,i)=>btn('<b>'+'ABCD'[i]+'</b><span class="math">'+formula(v)+'</span>',multi?'toggleOption(this)':'answer('+i+')')).join('')
 return '<div class="grid">'+choices+'</div>'+(multi?'<button class="sun multiOK" disabled onclick="sendOptions()">確認多選</button>':'')
}
function chosenLetters(){
 return [...ui.querySelectorAll('.grid button[aria-pressed=true] b')].map(b=>b.textContent).join('')
}
function toggleOption(b){
 b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))
 const letters=chosenLetters(),ok=ui.querySelector('.multiOK')
 ok.disabled=!letters
 ok.textContent='確認多選　'+letters
}
function sendOptions(){const letters=chosenLetters();if(letters)answer(letters)}

function entry(e){
if(e.type==='num')return numeric(e)
let hint=({root:'用根號及分數作答',plane3:'填共面或不共面',vector:'輸入有序座標，如 (1,2)',range:'填兩個區間，可省略度數符號',sign:'填 > 或 <',signed:'輸入正負數或分數',pairs:'有序數對用頓號分隔',edges:'例如 AB，棱名用頓號分隔',angles:'用「或」分隔兩個角度',angle:'輸入角度數值',planes:'用「或」分隔不同情況',line:'用「或」分隔不同情況',num:'輸入數值或分數'})[e.type]||'輸入文字答案'
let chars=({plane3:'不 共 面',sign:'> <',root:'1 2 3 4 5 6 7 8 9 0 − √ /',signed:'1 2 3 4 5 6 7 8 9 0 − / .',vector:'1 2 3 4 5 6 7 8 9 0 − ( , )',range:'0 1 2 3 4 5 6 7 8 9 [ ] ( ) , ∪',edges:'A B C D ₁ ′ 、',pairs:'1 2 3 4 5 6 ( , ) 、',angles:'1 2 3 4 5 6 7 8 9 0 ° 或',num:'1 2 3 4 5 6 7 8 9 0 . / %',angle:'1 2 3 4 5 6 7 8 9 0',rel:'平 行 相 交 異 面 垂 直',planes:'平 行 相 交 重 合 或',line:'平 行 相 交 或 在 面 內 垂 直',sample:'分 層 抽 樣 簡 單 隨 機',observe:'觀 測 實 驗 數 據'})[e.type].split(' ')
return '<form onsubmit="event.preventDefault();submitFill()"><div class="editMath"><input oninput="updateMath()" id="response" inputmode="none" autocomplete="off" maxlength="90" placeholder="'+hint+'"><span id="typeset" aria-hidden="true"></span></div><div class="pad">'+chars.map(t=>'<button type="button" onclick="insertToken(this.dataset.key)" data-key="'+t+'">'+(t=="/"?"分數":t)+'</button>').join('')+'<button type="button" onclick="insertToken(null)">⌫</button><button class="sun">確定</button></div></form>'}
function insertToken(v){let f=$('#response'),a=f.selectionStart,b=f.selectionEnd;if(v==null&&a==b)a=Math.max(0,a-1);f.setRangeText(v||'',a,b,'end');f.scrollLeft=f.scrollWidth;updateMath()}
function submitFill(){let v=$('#response').value.trim();if(v)answer(v)}
function encounter(i,wild=rollWild(i)){
s.e={i,wild,ally:s.buddy,mine:profile(s.buddy).hp,hp:wild.max,area:s.area,...question(),start:Date.now()};typed='';phase='ask';begin=clock;save();render();sendOut(-1)}
function play(deferRender=false){if(!s.e)chooseLive();phase=s.clinic?'clinic':s.e&&s.e.win===false&&!s.e.mine?'review':s.e&&'win'in s.e?'result':s.e?(s.e.rate?'review':'ask'):'pause';begin=clock;if(deferRender!==true)render()}
function toggleWalk(){phase=phase=='walk'?'pause':'walk';if(phase==='pause')ui.style.opacity='';render()}
function companion(){
 const i=s.buddy,p=profile(i),[max,atk,def]=power(i),xp=need(p)
 const portrait=document.createElement('canvas')
 portrait.width=portrait.height=196
 const original=c
 try{c=portrait.getContext('2d');pet(i,98,104,108)}finally{c=original}
 function gauge(label,v,total,color){
  return '<span class="values">'+label+'<b>'+v+' / '+total+'</b></span><span class="track"><span style="width:'+Math.min(100,100*v/total)+'%;background:'+color+'"></span></span>'
 }
 return '<button class="companion '+rankClass(i)+' '+(s.bag[i]>=5?'gilded':'')+'" onclick="book(true)" aria-label="查看及更換出戰寵物"><span class="who">'+sprite('buddy',portrait)+'<span><small>'+(p.hp?(s.bag[i]>=20?'森林之友':'出戰中'):s.area?'尋找保健室':'尋找醫院')+'</small><strong>'+titleOf(i)+'</strong>Lv. '+p.lv+' '+badge(i)+'</span></span>'+
 gauge('血量',p.hp,max,p.hp<=max*.25?'#ff8272':'#65e5ae')+gauge('經驗',p.xp,xp,'#ffcd60')+
 '<span class="attributes"><span>攻擊 <b>'+boostAtk(atk)+'</b></span><span>防禦 <b>'+def+'</b></span><span>暴擊 <b>'+allyCrit(i)+'%</b></span></span><span class="switcher">'+(p.hp?'更換寵物':'查看隊伍')+'　›</span></button>'
}

const partners=[[0,'均衡型','攻守兼備'],[1,'攻擊型','擅長猛攻'],[3,'防禦型','血厚耐打']]
let candidate=null
function welcome(){
 const cards=partners.map(([i,role,trait])=>'<button class="seedCard" aria-pressed="'+(candidate===i)+'" onclick="pickPartner('+i+')"><small>'+role+'</small>'+portrait(i,true)+'<strong>'+names[i]+'</strong><span>'+trait+'</span></button>').join('')
 return '<div class="welcome"><div class="seedBook"><button class="seedSettings" onclick="settings()">設定</button><div class="mentor"><div class="helloFriend">'+portrait(candidate??0,true)+'</div><div><small>晨光森林　✦　'+names[candidate??0]+'</small><h1>選擇你的第一位夥伴</h1><b data-player></b>，歡迎來到晨光森林！選好夥伴，森羽博士就會教你答題和捕捉精靈。</div></div><div class="seedRow">'+cards+'</div><button class="sun seedGo" '+(candidate===null?'disabled':'')+' onclick="beginIntro()">'+(candidate===null?'請點選一位夥伴':'和'+names[candidate]+'一起出發　›')+'</button></div></div>'
}
function pickPartner(i){
 if(!s.intro||cut||!partners.some(p=>p[0]===i))return
 candidate=i;render()
}
function beginIntro(){
 if(!s.intro||candidate===null||cut)return
 transition(()=>{
  delete s.intro
  s.buddy=candidate;s.bag[candidate]=1;s.area=0
  const i=4,wild=wildStats(i,1,0)
  s.e={i,wild,ally:candidate,mine:profile(candidate).hp,hp:wild.max,area:0,...practice(1)}
  phase='ask';begin=clock;save();render();sendOut(-1)
 })
}
function practice(step){
 return step===1?{lessonStep:1,q:'正方體共有多少個面？',opts:['4','6','8','12'],ans:'6',why:'上下、前後、左右各有兩個面，共有 6 個面。'}:
 {lessonStep:2,q:'袋中有 3 顆紅球和 1 顆藍球。每顆球被抽中的機會相同，隨機抽一顆，抽到藍球的概率是多少？',opts:['1/2','1/3','1/4','3/4'],ans:'1/4',why:'4 顆球中只有 1 顆藍球，所以概率是 1/4。'}
}
function mentorLine(e){
 const capture=e.lessonStep===2
 const msg=!e.rate?(capture?'命中了！對方血量越低，越容易捕捉。再答對一題就能投球。':'看，是青藤鹿！點選正確答案，讓'+names[e.ally]+'發動攻擊。'):
 !e.good?'別擔心，練習不會扣血。看看提示，再試一次吧！':
 capture?'答對了！點「投出捕捉球」，這一次一定成功。':'答對了！點「攻擊」降低青藤鹿的血量。'
 return '<div class="mentorLine"><img alt="森羽博士" src="'+professor.src+'"><span>'+msg+'</span></div>'
}
function retryPractice(){
 if(phase!=='review'||!s.e?.lessonStep||s.e.good)return
 delete s.e.rate;delete s.e.good;phase='ask';save();render()
}

// Only the winning display name and result are returned for each record.
const honours=[
 ['points','綜合實力榜','分'],
 ['good','解題達人榜','題'],
 ['accuracy','精準學霸榜','%'],
 ['best','連勝紀錄榜','題'],
 ['caught','精靈捕捉榜','隻'],
 ['strongest','最強精靈榜','級'],
 ['wins','訓練師榜','勝'],
 ['fixed','逆轉學霸榜','次']
]
let hallData={},hallTab=0
function drawHall(tab=0){
 if(!hallData || !modal.querySelector(".honourTabs"))return
 hallTab=tab
 const grid=modal.querySelector('.honourGrid')
 if(!grid)return
 modal.querySelectorAll('.honourTabs button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===tab)))
 grid.className='honourGrid tab'+tab
 const badges=tab===1?dexOrder.map(i=>['pet'+i,names[i],'級',i]):honours
 grid.innerHTML=badges.map(([key,title,unit,icon],index)=>{
  const win=hallData[key]
  if(tab===1&&!s.bag[icon]){
   return '<div class="hallCard mystery lockedRecord">'+portrait(icon,true,'hallPet')+'<div class="hallScore">'+(win?Number(win.score).toLocaleString('zh-Hant')+'<small> 級</small>':'—')+'</div></div>'
  }
  const medal=tab?portrait(icon,true,'hallPet'):'<div class="hallSeal" aria-hidden="true" style="background-position:'+(index%4*100/3)+'% '+(index<4?0:100)+'%"></div>'
  return '<div class="hallCard '+(win?'':'vacant')+'">'+medal+'<strong>'+title+'</strong><div class="hallName" data-key="'+key+'"></div><div class="hallScore">'+(win?Number(win.score).toLocaleString('zh-Hant')+'<small> '+unit+'</small>':'—')+'</div></div>'
 }).join('')
 grid.querySelectorAll('.hallName').forEach(el=>{el.textContent=hallData[el.dataset.key]?.name||'尚待挑戰'})
 grid.scrollTop=0
}
async function hall(){
 modal.innerHTML='<section class="honourHall" role="dialog" aria-label="排行榜"><div class="partyHead"><h2>排行榜</h2><button aria-label="關閉排行榜" onclick="closePanel()">×</button></div><div class="honourTabs">'+['八大榜首','精靈紀錄'].map((label,i)=>btn(label,'drawHall('+i+')')).join('')+'</div><div class="honourGrid" aria-live="polite"></div></section>'
 const grid=modal.querySelector('.honourGrid')
 grid.textContent=student.guest?'請使用學生帳號登入，即可查看排行榜。':'正在讀取紀錄…'
 hallTab=0;hallData=null
 if(student.guest){modal.querySelector('.honourTabs').remove();return}
 try{
  const data=await student.champions()
  if(!grid.isConnected)return
  hallData=data;drawHall(hallTab)
 }catch(e){
  if(!grid.isConnected)return
  modal.querySelector('.honourTabs').remove()
  grid.textContent=e.expired?'登入已過期，請重新登入。':'暫時無法連線，請稍後再試。'
  if(!e.expired)grid.insertAdjacentHTML('beforeend',btn('重試','hall()','sun'))
 }
}
function startPage(){
 const actions=['transition(play)','book()','settings()','hall()']
 return '<div class="petHello"><b data-player></b>，你來啦！<br>今天一起去探險吧！</div><nav class="isleMenu" aria-label="主選單"><h1><img src="'+brandURL+'" alt="解題精靈使"></h1>'+
 ['出發探索','圖鑑','設定','排行榜'].map((label,i)=>'<button '+('onclick="'+actions[i]+'"')+'><span>'+label+'</span></button>').join('')+'</nav>'
}
function header(){
 const area=btn(s.area?'星光學廊 ▾':'晨光森林 ▾','destinations()',s.area?'region academy':'region')
 const controls=btn('圖鑑 '+owned().length+'/'+names.length,'jumpPage('+s.area*10+')')+btn('設定','settings()')
 return '<header class="trailNav">'+controls+area+'</header>'
}
function award(e){
 const p=profile(e.ally),pct=Math.min(100,p.xp/need(p)*100)
 const heading=e.win?'捕捉成功':e.gain?'戰鬥勝利':'戰鬥結束'
 const status=e.win?'獲得 '+wildName(e):e.gain?'擊倒了 '+wildName(e):wildName(e)+' 已離開'
 const note=e.evolved?'進化成 '+titleOf(e.ally):e.up?'血量 +'+e.gains[0]+'　攻擊 +'+e.gains[1]+'　防禦 +'+e.gains[2]:''
 const details=e.win?(e.lessonStep?'森羽博士：做得好！繼續探索後，點「向前行」開始冒險吧。':'圖鑑 No. '+dexLabel(e.i)+'　收藏 '+s.bag[e.i]+' 隻'+(milestones[s.bag[e.i]]?'<br>解鎖 '+milestones[s.bag[e.i]]:'')):
 e.gain?'<div class="rewardLine">'+titleOf(e.ally)+'<b>經驗 +'+e.gain+'</b></div><div class="xpTrack"><i style="width:'+pct+'%"></i></div><div class="rewardLine"><small>Lv. '+p.lv+'</small><small>'+p.xp+' / '+need(p)+'</small></div>'+(note?'<small>'+note+'</small>':''):''
 return '<div class="award" role="dialog" aria-label="'+heading+'"><div class="rewardContent"><h2>'+heading+'</h2><div class="rewardTarget">'+badge(e.i)+status+'</div><div class="rewardDetails">'+details+'</div>'+btn('繼續探索　›','transition(next)','sun')+'</div></div>'
}
function render(){
sound.sync()
let e=s.e,html=['walk','pause'].includes(phase)?header():'',tag=x=>'<span class="tag">'+x+'</span>'
if(e?.retry||e?.offers){ui.innerHTML=retryView(e);return}
if(phase==='home')html=s.intro?welcome():startPage();if(phase==='lesson')html=s.kwok?kwokView():s.invite?invitation():s.match?.done?scoreView():lessonView()
if(['walk','pause'].includes(phase))html+=companion()+giftRack()+'<article style="bottom:4%">'+btn(phase=='walk'?'Ⅱ 暫停':'向前行 ›','toggleWalk()','trek')+'</article>'
if(phase=='clinic'||phase=='healed'){
let done=phase=='healed';ui.style.opacity=''
html='<article class="infirmary"><div class="clinicTitle">✦　'+(s.area?'星光學廊 · 保健室':'晨光森林 · 精靈醫院')+'　✦</div><h2>'+(done?'全隊已恢復健康！':'要為精靈治療嗎？')+'</h2><p>'+(done?'所有精靈的血量已回滿。':'受傷 '+(wounded().length-owned().length+ready().length)+' 隻　陣亡 '+(owned().length-ready().length)+' 隻')+'</p><div class="actions">'+(done?'':btn('全隊治療及復活','heal()','sun'))+(done||ready().length?btn(done?'繼續探索':'略過','transition(leave)',done?'sun':'dark'):'')+'</div></article>'}
if(phase=='strike')html=''
if(isGiant(e?.i)&&['strike','counter'].includes(phase))html=giantMeter(e,phase==='strike'?Math.min(e.wild.max,e.hp+e.damage):e.hp)
if(phase=='fly')html=''
if(phase==='result')html+=award(e)
if(['review','ask'].includes(phase)){
html+=meter(e.ally,e.mine,true)+(e.mine?meter(e.i,e.hp,false):'')
html+='<div class="bubble q"><div class="scrollQ"><div class="stem"><div>'+formula(e.q)+'</div>'+figure(e.fig)+'</div></div></div><div class="bubble a"><div class="scrollA">'
if(e.lessonStep)html+=mentorLine(e)
if(!e.rate&&e.fill&&e.note)html+='<small>'+e.note+'</small>'
if(e.rate){
let dmg=hit(e.ally,e.i)
if(e.lessonStep)html+='<p>'+formula(e.why)+'</p>'+(!e.good?btn('再試一次','retryPractice()','sun'):e.lessonStep===1?btn('攻擊','attack()','sun'):btn('投出捕捉球　100%','throwOrb()','sun'))
else if(s.match)html+=matchFeedback(e,dmg);else html+=(e.escape&&e.good?'答對了，成功逃走！':e.escape&&e.mine?'逃走失敗，我方 −'+e.damage+' HP　正確答案':e.good?'答對了！':e.mine?'我方 −'+e.damage+' HP　正確答案':'我方血量歸零，野生精靈已離開。正確答案')+math((e.good&&e.writtenFraction&&e.writtenFraction!==e.ans?formula(e.writtenFraction)+' = ':'')+formula(e.ans))+'<p>'+formula(e.why)+'</p>'+(e.escape&&e.good?btn('繼續探索','transition(next)','sun'):e.good?'<div class="actions">'+btn(dmg>=e.hp?'擊倒　+'+battleXP(e)+' 經驗':'攻擊 −'+dmg+' HP'+(Math.round(dmg*1.5)>=e.hp?'（暴擊可擊倒）':''),'attack()','dark')+(isGiant(e.i)?'':btn('捕捉 '+chance()+'%','throwOrb()','sun'))+'</div>':e.mine?'<div class="actions">'+btn('再答一題','round()','dark')+btn('逃走','tryEscape()','sun')+'</div>':btn('繼續探索','transition(next)','sun'))}
else if(e.fill)html+=entry(e)
else html+=(e.lessonStep||!e.note?'':'<small class="turnNote">'+e.note+'</small>')+bankOptions(e)
html+='</div></div>'}
ui.innerHTML=html;if(phase==='home'){const nameTag=document.querySelector('[data-player]');if(nameTag)nameTag.textContent=student.name}}

function duelFeedback(e){
 if(!e.lessonStep)s.combo=e.good?(s.combo||0)+1:0
 const effect=document.createElement('div')
 effect.className='verdict '+(e.good?'correct':'miss')
 effect.setAttribute('role','status')
 effect.textContent=e.good?'✓ 答對了！':'再想一想！'
 document.body.append(effect)
 setTimeout(()=>effect.remove(),1100)
 if(!e.good&&!reduceMotion.matches){
  const frames=[0,-5,4,-3,2,0].map(x=>({translate:x+'px 0'}))
  for(const layer of [cv,ui])layer.animate?.(frames,{duration:260})
 }
}

function answer(v){if(scenes.length||phase!='ask')return;let e=s.e;if(e.fill&&e.type==='num'&&/^\d+(?:\.\d*)?\/\d+$/.test(v))e.writtenFraction=v;e.good=e.type==='multi'?v===e.ans:e.fill?grade(e,v):e.opts[v]===e.ans;duelFeedback(e);sound.effect(e.good?'correct':'wrong');if(e.lessonStep){e.rate=chance();phase='review';save();render();return}
student.track(e,v);remember(e);s.total++
 if(e.offers){if(e.good)s.ok++;e.rate=1;phase='review';save();render();return}
 if(e.good&&!e.retry&&blessed(3)){
  const max=power(e.ally)[0]
  profile(e.ally).hp=e.mine=Math.min(max,e.mine+Math.round(max*.1))
 }
 if(e.retry){
  e.rate=1;e.cleared=s.errors[problemId(e)]==null
  if(e.good){s.ok++;Object.assign(e,grow(e.ally,studyXP(e.ally,30)))}
  phase='review';save();render();if(e.up)ceremony(e,false);return
 }
 e.rate=(s.match||isGiant(e.i))?1:chance();if(e.good){s.ok++;phase='review'}else{e.damage=Math.min(e.mine,rollHit(e,true));e.mine-=e.damage;profile(e.ally).hp=e.mine;phase='counter';begin=clock}save();render()}

function tryEscape(){
 if(phase!=='review'||!s.e?.mine||s.e.good)return
 round('答對這題就能逃走，答錯會受到反擊。',true)
}
function round(note='',escape=false){let {i,hp,area,mine,ally}=s.e;s.e={i,wild:s.e.wild,hp,area,mine,ally,note,escape,...question()};typed='';phase='ask';save();render()}
function attack(){if(s.e?.lessonStep===2)return;if(phase!='review'||!s.e.good||s.e.escape)return;s.e.damage=Math.min(s.e.hp,rollHit(s.e,false));s.e.hp=Math.max(0,s.e.hp-s.e.damage);phase='strike';s.e.pending=true;save();begin=clock;render()}
function throwOrb(){if(!s.e||isGiant(s.e.i))return;if(s.e?.lessonStep===1)return;if(s.match||s.e?.retry)return;if(phase!='review'||!s.e.good||s.e.escape)return;s.e.caught=rand(100)<=chance();save();phase='fly';begin=clock;render()}
function finish(){let e=s.e;if(!e||isGiant(e.i))return;const first=!s.bag[e.i];if(!e.caught){round('捕捉失敗，血量保留！');return}delete e.caught;e.win=true;s.bag[e.i]=(s.bag[e.i]||0)+1;profile(e.i);phase='result';save();render();if(first){sheet=e.i;ceremony(e,true)}}
function next(){if(s.match?.done||s.e?.wild&&!s.e.lessonStep)spendGifts();delete s.match;s.e=null;chooseLive();save();play()}
function closePanel(){modal.innerHTML='';save();render()}
const heroNames=['森林冒險家','天才學者','烈焰挑戰者','活力探索家','星辰魔法師','自然精靈使']
const heroArt=heroNames.map((_,i)=>{
 const im=new Image()
 im.src='assets/trainers/hero'+i+'.webp'
 return im
})
function chooseHero(edit=false){
 const panel=document.createElement('section')
 panel.className='heroPanel'
 panel.setAttribute('role','dialog')
 panel.setAttribute('aria-modal','true')
 panel.setAttribute('aria-labelledby','heroTitle')
 panel.innerHTML='<h2 id="heroTitle">選擇你的精靈使</h2><div class="heroGrid">'+heroNames.map((name,i)=>
  '<button aria-pressed="false"><img alt="" src="'+heroArt[i].src+'"><b>'+name+'</b></button>').join('')+
  '</div><footer>'+(edit?'<button class="heroBack">取消</button>':'')+'<button class="sun heroOK" disabled>確認造型</button></footer>'
 modal.replaceChildren(panel)
 const choices=panel.querySelectorAll('.heroGrid button'),ok=panel.querySelector('.heroOK')
 let selected
 function select(i){
  selected=i
  choices.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
  ok.disabled=false
 }
 choices.forEach((b,i)=>b.onclick=()=>select(i))
 if(edit){
  select(s.hero)
  panel.querySelector('.heroBack').onclick=settings
 }else ui.inert=true
 ok.onclick=()=>{
  if(!heroArt[selected])return
  s.hero=selected
  save()
  if(edit)settings()
  else{modal.replaceChildren();ui.inert=!!cut||!!scenes.length}
 }
 choices[s.hero??0].focus({preventScroll:true})
}

function settings(){
 const fsButton=screenButton()
 modal.innerHTML='<section class="volumeBox" role="dialog" aria-label="遊戲設定"><div class="partyHead">'+fsButton+'<h2>遊戲設定</h2><button aria-label="關閉設定" onclick="closePanel()">×</button></div><div class="accountGreeting"></div>'+sound.controls()+'<div class="accountActions">'+btn(student.guest?'返回登入':'登出','save();student.leave()','signOut')+btn('返回主畫面','goHome()','sun')+'</div></section>'
 const greeting=modal.querySelector('.accountGreeting')
 greeting.textContent=student.guest?'小旅人，你好！ · 訪客模式':'精靈使'+(student.name==='精靈使'?'':student.name)+'，你好！'
 greeting.after(student.status);if(!student.guest)greeting.after(student.indicator)
 if(heroArt[s.hero])greeting.insertAdjacentHTML('afterend','<button class="heroChange" onclick="chooseHero(true)"><img alt="" src="'+heroArt[s.hero].src+'">'+heroNames[s.hero]+'　更換造型 ›</button>')
}
function goHome(){phase='home';ui.style.opacity='';closePanel()}
const stories=[
 "我把樹枝扔出去，芽芽犬就追了出去。十分鐘後，牠叼回一棵小樹，還帶了三隻不肯搬家的松鼠。", // 芽芽犬
 "花瓣兔一害羞就用長耳朵把自己包成花苞。今天有隻蜜蜂來採蜜，花苞小聲說：「今日休息。」", // 花瓣兔
 "月雲貓躲進夜霧，只露出額上的月牙。今晚天上有兩個月亮，其中一個剛剛打了個呵欠。", // 月雲貓
 "冰拳熊替我把果汁冰一冰。現在我有一枝橙味雪條，還有一隻暫時拿不回拳頭的熊。", // 冰拳熊
 "青藤鹿的角上住了一窩小鳥。今天牠跑得特別急，原來樹上的乘客快要上學遲到了。", // 青藤鹿
 "焰羽隼俯衝時，翅尖會擦出金色火花。自從有次低飛掠過粟米田，大家看見牠就拿出紙袋等爆谷。", // 焰羽隼
 "蘋果豚頂着蘋果漂過小溪，全程一動也不動。為了確認牠有沒有睡着，我試着拿走蘋果。牠動了。", // 蘋果豚
 "泡泡螈吹了一個能把自己裝進去的大泡泡。牠在裏面開心得拍手。觀察到此為止，筆記濕了。", // 泡泡螈
 "浪尖企鵝每天花半小時把頭上的浪花梳好，再用三秒鐘滑進水裏。上岸後，又是半小時。", // 浪尖企鵝
 "星尾蜂靠跳舞告訴同伴哪裏有花蜜。今天牠飛到一半打了個噴嚏，整隊蜜蜂轉彎進了我家。", // 星尾蜂
 "墨墨鼠的羽毛尾巴會自動抄筆記。牠上課睡着了，尾巴還很盡責地記下了每一聲鼻鼾。", // 墨墨鼠
 "橡皮兔看到錯字就忍不住用耳朵擦掉。今天老師在黑板上寫了「錯誤示範」，示範只維持了兩秒。", // 橡皮兔
 "紙翼雀把雙翼一合，左右花紋剛好重疊。老師請牠示範軸對稱，牠合上翅膀，從半空掉了下來。", // 紙翼雀
 "圖書館有本書逾期了三個月，今天終於自己爬回來。書殼龜說，牠一收到通知就出發了。", // 書殼龜
 "粉筆貓走路只拐直角。追着尾巴跑了四圈，地上多了四個正方形，尾巴還是差一點點。", // 粉筆貓
 "我問算珠松鼠：「十粒堅果吃掉三粒，還剩多少？」牠示範了三次。現在只剩一粒。", // 算珠松鼠
 "尺尺企鵝量身高時，堅持要量到頭頂最高處。今天牠比昨天高了兩厘米，因為有一撮毛翹了起來。", // 尺尺企鵝
 "星圖狐用尾巴在天花板上畫星座。大家都說新星座很像雞腿。牠看了看鐘，果然到午飯時間了。", // 星圖狐
 "我問智慧梟有沒有更短的解法。牠點點頭，把兩米長的卷軸攤開，指着最末那行：「看這裏。」", // 智慧梟
 "陽光穿過幾何龍的翅膀，在地上投出一堆三角形。全班數了三次，答案都不同。請牠先別拍翼。", // 幾何龍
 "下雨時，小蟲都擠到菇菇豬背上的菇傘下。今天雨停了牠還不敢打滾，最後一位乘客是蝸牛。", // 菇菇豬
 "蜜角羊左角的蜂蜜比右角重，走路老是向左偏。牠請我幫忙吃掉一點。現在向右偏了。", // 蜜角羊
 "蓮心蛇扮成一朵蓮花，等青藤鹿來喝水。一隻青蛙先坐了上去。雙方都不肯先動，已經兩小時了。", // 蓮心蛇
 "星鬃駒的蹄印會發光七秒，方便大家跟着牠走。昨晚我跟着蹄印走了六圈，才發現牠在跑步熱身。", // 星鬃駒
 "焰牙虎的潛行訓練很成功，整個晚上都沒人見到牠。只見兩道發光的眉毛，蹲在草叢裏等了半天。", // 焰牙虎
 "筆角牛用鉛筆角在值日簿上打剔。今天牠打了個噴嚏，星期一到星期五的地都掃完了。", // 筆角牛
 "叮噹雞的下課鈴總是提早一分鐘響。風紀找牠談過後，鈴聲準時了，牠自己提早一分鐘去了小食部。", // 叮噹雞
 "揮毫猴用尾巴按住圓心，一轉身就畫出一個圓。曾sir 問牠半徑是多少，牠伸直手臂說：「咁長。」", // 揮毫猴
 "夜讀蝠倒掛着看成績表，興奮地說自己考了 96 分。我把成績表轉正再看，還真是 96 分。", // 夜讀蝠
 "羅盤狼從不迷路。昨天牠帶新同學去數學室，途中經過小食部三次。牠說那是三條不同的路。", // 羅盤狼
]
// Draw directly from the source. file:// images may be drawn but cannot be exported.
const portraits=new Map()
function sprite(key,image,cls=''){
 portraits.set(key,image)
 return '<game-sprite data-key="'+key+'" class="'+cls+'"></game-sprite>'
}
customElements.define('game-sprite',class extends HTMLElement{
 connectedCallback(){
  const src=portraits.get(this.dataset.key)
  const tile=document.createElement('canvas')
  tile.className='sprite '+this.className
  tile.width=src.naturalWidth||src.width
  tile.height=src.naturalHeight||src.height
  tile.getContext('2d').drawImage(src,0,0)
  this.replaceWith(tile)
 }
})
function portrait(i,base=false,cls='',form=0){
 const id=[i,base?'guest'+form:stage(i),base?'':s.roster[i]?.skin].join('-')
 if(portraits.has(id))return sprite(id,portraits.get(id),cls)
 const tile=document.createElement('canvas'),old=c
 tile.width=tile.height=360
 try{c=tile.getContext('2d');pet(i,180,194,197,false,0,base?'base':'owned',form)}finally{c=old}
 return sprite(id,tile,cls)
}
let sheet=s.area*10,turning=false
function leaf(i,right){
 const known=!!s.bag[i],p=known?profile(i):null
 if(right&&!known)return '<div class="folio right"><div class="lineTitle">✦　觀察筆記　✦</div><p class="secret">捕捉這隻精靈後，即可解鎖觀察筆記和能力資料。</p></div>'
 const [max,a,d]=known?power(i):stats[i]
 const can=known&&p.hp&&i!==s.buddy&&!s.e&&['home','walk','pause'].includes(phase)
 const num=dexLabel(i)
 const data=known?'<div class="spec">'+[['等級','Lv. '+p.lv],['血量',p.hp+'/'+max],['攻擊',a],['防禦',d],['暴擊率',critRates[i]+'%'],['暴擊傷害','150%'],['經驗',p.xp+'/'+need(p)],['收藏',s.bag[i]+' 隻']].map(([key,val])=>'<div>'+key+' <b>'+val+'</b></div>').join('')+'</div>':'<p class="secret">捕捉後解鎖能力資料</p>'
 if(right)return '<div class="folio right"><div class="lineTitle">✦　觀察筆記　✦</div><p>'+stories[i]+'</p>'+data+(known?btn('養成資料','detailsOf('+i+')','dark'):'')+(can?btn('設為出戰','selectBuddy('+i+')','dark'):known?'<strong>'+(p.hp?i===s.buddy?'✦ 出戰中':'已收藏':'待復活')+'</strong>':'')+'</div>'
 return '<div class="folio left '+rankClass(i)+'"><div class="lineTitle">No. '+num+'　·　'+areas[regionOf(i)]+'</div><div class="seal '+(known?'':'mystery')+'">'+portrait(i)+'</div><h2>'+(known?titleOf(i):'？？？')+'</h2>'+badge(i)+' <small>'+(known?'已收錄':'尚未捕捉')+'</small></div>'
}
function jumpPage(i){sheet=i;book()}
function cardView(region=-1){
 const ids=dexOrder.filter(i=>region===-1||regionOf(i)===region)
 const picker='<select class="dexFilter" aria-label="圖鑑地區" onchange="cardView(Number(this.value))">'+['全部地區',...areas].map((name,k)=>'<option value="'+(k-1)+'" '+(region===k-1?'selected':'')+'>'+name+'</option>').join('')+'</select>'
 modal.innerHTML='<div class="journal collection"><div class="binding">'+picker+'<span>'+ids.filter(i=>s.bag[i]).length+' / '+ids.length+'</span>'+btn('返回書本','book()','viewSwap')+btn('關閉','closePanel()')+'</div><div class="indexGrid">'+ids.map(i=>{
  const known=!!s.bag[i]
  return btn('<span class="rankRow"><small>No. '+dexLabel(i)+'</small>'+badge(i)+'</span>'+portrait(i)+'<b>'+(known?titleOf(i):'？？？')+'</b><em>'+(known?(i===s.buddy?'出戰中 · ':'')+'Lv. '+profile(i).lv:'未捕捉')+'</em>','jumpPage('+i+')',rankClass(i)+' '+(!known?'mystery':i===s.buddy?'leader':''))
 }).join('')+'</div></div>'
}
function book(team=false){
 if(team)return teamPicker()
 sound.effect('page',.72)
 turning=false
 modal.innerHTML='<div class="journal"><div class="binding"><span>✦　精靈圖鑑　'+owned().length+' / '+names.length+'</span>'+btn('卡片總覽','cardView()','viewSwap')+btn('關閉','closePanel()')+'</div><div class="spread"></div><div class="pager">'+btn('‹ 上一頁','turnTo(adjacent(-1))')+'<div class="tabs"></div>'+btn('下一頁 ›','turnTo(adjacent(1))')+'</div></div>'
 const pages=$('.spread')
 pages.innerHTML=leaf(sheet,false)+leaf(sheet,true)
 refreshTabs()
 let sx,sy
 pages.ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY}
 pages.ontouchend=e=>{
  let dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.4){e.preventDefault();turnTo(adjacent(-Math.sign(dx)))}
 }
}
addEventListener('resize',()=>{if($('.journal .pager .tabs'))refreshTabs()})
function refreshTabs(){
 const tabs=$('.tabs'),count=Math.min(11,Math.max(1,Math.floor((tabs.clientWidth||innerWidth*.56)/Math.max(48,innerHeight*.066))))
 const start=Math.max(0,Math.min(dexOrder.length-count,dexNumber(sheet)-1-Math.floor(count/2)))
 tabs.innerHTML=dexOrder.slice(start,start+count).map(j=>btn(dexLabel(j),'turnTo('+j+')',j===sheet?'here':'')).join('')


 $('.pager').firstChild.disabled=dexNumber(sheet)===1
 $('.pager').lastChild.disabled=dexNumber(sheet)===dexOrder.length
}
function turnTo(i){
 if(turning||!names[i]||i===sheet)return
 const pages=$('.spread'),forward=dexNumber(i)>dexNumber(sheet),old=sheet
 sound.effect('page',.72);turning=true;sheet=i;refreshTabs()
 const front=leaf(old,forward),back=leaf(i,!forward)
 pages.innerHTML=leaf(forward?old:i,false)+leaf(forward?i:old,true)+'<div aria-hidden="true" class="turn '+(forward?'forth':'reverse')+'">'+front+back+'</div>'
 const moving=pages.lastChild
 pages.querySelectorAll('button').forEach(b=>b.disabled=true)
 const anim=moving.animate([{transform:'rotateY(0)'},{transform:'rotateY('+(forward?-180:180)+'deg)'}],{duration:reduceMotion.matches?1:610,easing:'ease-in-out',fill:'forwards'})
 anim.onfinish=()=>{if(pages.isConnected){pages.innerHTML=leaf(i,false)+leaf(i,true);turning=false}}
}
document.addEventListener('keydown',ev=>{
 if(!$('.journal'))return;if($('.collection')){if(ev.key==='Escape')closePanel();return}
 if(ev.key==='ArrowLeft')turnTo(adjacent(-1))
 if(ev.key==='ArrowRight')turnTo(adjacent(1))
 if(ev.key==='Escape')closePanel()
})
const eventImages=[]

function splitCoaches(sheets,tsang){
 const cuts=[[25,425,862,1284,1698,2172],[0,398,835,1255,1718,2172]]
 for(let j=0;j<2;j++)for(let i=0;i<5;i++){
  if(j===0&&i===3){eventImages.push(tsang);continue}
  const im=sheets[j],x=cuts[j][i],tile=document.createElement('canvas')
  tile.width=cuts[j][i+1]-x;tile.height=im.height
  const g=tile.getContext('2d')
  g.drawImage(im,-x,0)
  if(location.protocol!=='file:'){
  const data=g.getImageData(0,0,tile.width,tile.height)
  for(let p=3;p<data.data.length;p+=4)data.data[p]=Math.max(0,(data.data[p]-80)*255/175)
  g.putImageData(data,0,0)
  }
  eventImages.push(tile)
 }
 eventImages.push(...sheets.slice(2))
}
function loadForest(){
 const sheets=["assets/trainers/academy.webp","assets/trainers/forest.webp","assets/trainers/revision.webp","assets/trainers/luck.webp","assets/trainers/chen.webp","assets/trainers/kwok.webp"].map(src=>{const im=new Image();im.src=src;return im})
 const guest=pick(owned())??0,logo=document.querySelector('#brand')
 const tsang=new Image();tsang.src='assets/trainers/tsang.webp'
 let assets=[...heroArt,tsang,...giantArt,...zodiac,...sheets,...plates,...campusArt,lecturer,cottage,professor,clinicSign,logo,schoolHall,schoolArena,schoolWall,infirmaryArt,desks],count=0
 const load=$('#loading'),bar=$('#filled'),status=$('#loadStatus')
 $('#story').textContent=s.intro?'森羽博士和三位小夥伴在晨光森林等你。':s.bag[guest]?stories[guest]:'捕捉精靈，解鎖牠的觀察筆記。'
 let failed=false
 function decode(im){
  return new Promise((resolve,reject)=>{
   const finish=success=>{
    clearTimeout(timer)
    im.onload=im.onerror=null
    if(success)resolve()
    else reject(new Error(im.src.split('/').pop()))
   }
   const timer=setTimeout(()=>finish(false),45000)
   im.onload=()=>finish(true)
   im.onerror=()=>finish(false)
   if(im.complete)finish(im.naturalWidth>0)
  })
 }
 const waiting=assets.map(async im=>{
  await decode(im)
  if(failed)return
  if(im===(guest>=20?zodiac[0]:guest>=10?campusArt[0]:plates[2]))$('#guest').innerHTML=portrait(guest,true)
  const n=Math.min(99,Math.round(++count/assets.length*100))
  bar.style.width=n+'%';status.textContent='場景載入中　'+n+'%'
 })
 Promise.all(waiting).then(()=>{splitCoaches(sheets,tsang);bar.style.width='100%'
  status.textContent='準備就緒　100%'
  let started=false
  const close=()=>{if(started)return;started=true;render();if(!Number.isInteger(s.hero)||!heroArt[s.hero]){delete s.hero;chooseHero()}draw(performance.now());load.classList.add('away');setTimeout(()=>load.remove(),350)}
  load.onclick=close
  setTimeout(close,1700)
 }).catch(err=>{failed=true;status.textContent='載入失敗（'+err.message+'），點此重試';load.onclick=()=>location.reload();console.error(err)})
}






function detailsOf(i){
 if(!s.bag[i])return jumpPage(i)
 const known=!!s.bag[i],p=known?profile(i):null
 const [max,a,d]=known?power(i):stats[i]
 const can=known&&p.hp&&i!==s.buddy&&!s.e&&['home','walk','pause'].includes(phase)
 const data=known?'<div class="figures"><span>等級 <b>Lv. '+p.lv+'</b></span><span>血量 <b>'+p.hp+' / '+max+'</b></span><span>攻擊 <b>'+a+'</b></span><span>防禦 <b>'+d+'</b></span><span>暴擊率 <b>'+critRates[i]+'%</b></span><span>暴擊傷害 <b>150%</b></span><span>經驗 <b>'+p.xp+' / '+need(p)+'</b></span><span>收藏 <b>'+s.bag[i]+' 隻</b></span></div>':'<div class="hint">捕捉後可查看能力值</div>'
 modal.innerHTML='<section class="record"><div class="bio"><div class="art '+rankClass(i)+(s.bag[i]>=5?' golden':'')+(known?'':' mystery')+'">'+portrait(i)+'</div><div><small>NO. '+dexLabel(i)+'　·　'+areas[regionOf(i)]+'</small> '+badge(i)+'<h2>'+(known?titleOf(i):'？？？')+' <small>'+(!known?'未捕捉':!p.hp?'待復活':i===s.buddy?'出戰中':'已捕捉')+'</small></h2><p>'+stories[i]+'</p></div></div>' +data+(known?growthCard(i):'')+'<div class="actions">'+btn('返回圖鑑','book()','dark')+(can?btn('設為出戰','selectBuddy('+i+')','sun'):'')+'</div></section>'
}
function teamPicker(){
 const ids=owned().sort((a,b)=>dexNumber(a)-dexNumber(b)),can=!s.e&&['home','walk','pause'].includes(phase)
 const cols=Math.min(5,ids.length<=5?ids.length:Math.ceil(ids.length/2))
 const cards=ids.map(i=>{
  const pet=profile(i),hp=pet.hp,max=power(i)[0],pct=100*hp/max
  const lead=i===s.buddy&&hp>0
  const state=lead?'出戰中':hp?'':'待復活'
  return '<button type="button" class="partner '+rankClass(i)+' '+(lead?'deployed':hp?'':'resting')+'" '+(hp&&can?'onclick="selectBuddy('+i+')"':'disabled')+'>'+
   '<span class="partnerTop"><b>Lv. '+pet.lv+'</b>'+(state?'<strong>'+state+'</strong>':'')+'</span>'+
   ''+portrait(i)+''+badge(i)+'<span class="partnerName">'+titleOf(i)+'</span>'+
   '<span class="vital" aria-label="血量 '+hp+' / '+max+'"><i style="width:'+pct+'%;--life:'+(pct<=25?'#e45948':pct<=50?'#eba432':'#27b885')+'"></i></span>'+
   '<small>'+hp+' / '+max+'</small></button>'
 }).join('')
 modal.innerHTML='<section role="dialog" aria-label="選擇出戰精靈" class="party" style="--cols:'+cols+'"><div class="partyHead"><h2>選擇出戰精靈</h2><button aria-label="關閉" onclick="closePanel()">×</button></div><div class="phoneStats">'+titleOf(s.buddy)+'　攻擊 '+power(s.buddy)[1]+'　防禦 '+power(s.buddy)[2]+'　暴擊 '+critRates[s.buddy]+'%</div><div class="lineup">'+cards+'</div>'+(!ready().length?'<p>繼續前行，到'+(s.area?'保健室':'精靈醫院')+'復活全隊。</p>':'')+'</section>'
}
document.addEventListener('keydown',ev=>{if(ev.key==='Escape'&&$('.party'))closePanel()})

s.gap??=0;s.studied??=[];s.roster??={};s.coachGap??=0;s.retryGap??=0
for(const pet of Object.values(s.roster)){
 if(pet?.skin==='shine')pet.skin='base'
 if(pet)delete pet.shiny
}
if(s.e)delete s.e.rare
if(s.e&&((!names[s.e.i]&&!isGiant(s.e.i))||!names[s.e.ally??s.buddy]))s.e=null
if(!names[s.buddy])s.buddy=ready()[0]??owned()[0]??0
if(s.e){let e=s.e;e.area??=s.area;if(e.ally==null){e.ally=s.buddy;e.mine=stats[e.ally][0];e.hp=Math.max(1,Math.round((e.hp??100)*stats[e.i][0]/100));e.damage=0}}
if(!owned().length&&!s.e)s.intro=true
if(s.bankVersion!==1){s.topics=[0,1];s.recent=[];s.bankVersion=1;if(s.e&&!s.e.bank&&'win'in s.e)s.e=null;if(s.e&&!s.e.bank&&!('win'in s.e)){let {i,hp,mine,ally,area}=s.e;s.e={i,hp,mine,ally,area,...question()}}}
s.roster??={};s.stops??=0;s.area=(s.e?.area??s.area)===1?1:0
if(!s.circlePapers){s.topics=[...new Set([...s.topics,7,8,9,10,11,12,13])];s.circlePapers=true}
if(!s.extraPapers){s.topics=[...new Set([...s.topics,2,3,4,5,6])];s.extraPapers=true}
if(s.e&&!s.e.retry&&!s.e.offers&&regionOf(s.e.i)===0&&s.area===1){s.area=s.e.area=0}
owned().forEach(profile)
if(s.restoreHP){for(const i of owned())profile(i).hp=power(i)[0];delete s.restoreHP;s.rankGrowth=true}
s.errors??={}
if(!s.rankGrowth){
 for(const i of owned()){
  const p=profile(i),old=rawStats[i][0]+5*(p.lv-1)+10*stage(i)
  if(p.hp>0)p.hp=Math.min(power(i)[0],p.hp+power(i)[0]-old)
  if(s.e?.ally===i)s.e.mine=p.hp
 }
 if(s.e?.wild){
  const e=s.e,w=wildStats(e.i,e.wild.lv,e.wild.form)
  e.hp=Math.round(e.hp*w.max/e.wild.max);e.wild=w
 }
 s.rankGrowth=true
}
if(s.kwok||s.invite||s.match?.done)phase='lesson';else if(s.e?.retry||s.e?.offers)phase=s.e.rate?'review':'ask';else if(s.e){s.e.wild??=wildStats(s.e.i,1,0);s.e.area=s.area;profile(s.e.ally).hp=s.e.mine;if(!s.e.mine)s.e.win=false;play(true);if(s.e.pending)phase='strike';else if('caught' in s.e)phase='fly'}else if(s.clinic)phase='clinic';else if(s.lesson)phase='lesson';else chooseLive()
save()
loadForest()
