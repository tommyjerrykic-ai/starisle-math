async function isleApi(action,fields={}){
 const control=new AbortController(),timer=setTimeout(()=>control.abort(),18000)
 let out
 try{
  const r=await fetch('https://jeojvlzfozlzotpvuezv.supabase.co/functions/v1/isle',{method:'POST',headers:{'Content-Type':'application/json',apikey:'sb_publishable_EftL-BzeEePcgShOwbnfOg_95Z2RXvV'},body:JSON.stringify({action,...fields}),signal:control.signal,cache:'no-store'})
  if(!r.ok)throw Error()
  out=await r.json()
 }catch{throw Object.assign(Error('連線失敗，請檢查網絡後再試。'),{offline:true})}finally{clearTimeout(timer)}
 if(out.error)throw Object.assign(Error(out.error),{expired:out.expired})
 return out
}
