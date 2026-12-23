const APPS_URL = process.env.APPS_SCRIPT_URL || 'https://script.google.com/macros/s/AKfycbwSn0Fg6c5crShQLu48u78oREJLMtycYhrQy62_-Rpzbe1ZBZWWUCxlkuXrXynnXzQ-/exec';

const {send,handleCallback}=require('@vercel/queue');
const webpush=require('web-push');
const secret=process.env.PUSH_SECRET;
async function server(data){
 const res=await fetch(APPS_URL,{method:"POST",headers:{'content-type':'text/plain;charset=utf-8'},body:JSON.stringify({...data,secret,action:"timer34"}),signal:AbortSignal.timeout(19000)});
 if(!res.ok)throw Error('Apps Script');
 return res.json()
}
async function queue(job){
 const note=job.key.startsWith("note35_"),wait=Math.max(0,Math.ceil((job.due-Date.now())/1000));
 if(!note&&wait>15000||wait>366*86400)throw Error("Invalid delay");
 const delaySeconds=Math.min(wait,6*86400);
 await send("kasko-mola",job,{delaySeconds,retentionSeconds:Math.max(10800,delaySeconds+3600),idempotencyKey:`${job.id}-${job.n}`+(note?`-${job.hop||0}`:"")})
}
const fire=handleCallback(async message=>{
 const {key,n,due,id}=message;
 if(!id||!key||!Number.isSafeInteger(n)||!Number.isSafeInteger(due))return;
 const job={key,n,due,id};
 const check=await server({...job,mode:"check"});
 if(check.skip)return;
 const note=key.startsWith("note35_");
 if(note&&check.ok&&check.early&&due-Date.now()>10000){await queue({...job,hop:(message.hop||0)+1});return}
 if(!check.ok||check.early)throw Error("Check failed");
 webpush.setVapidDetails('mailto:admin@kasko.app',process.env.VAPID_PUBLIC_KEY,process.env.VAPID_PRIVATE_KEY);
 const stop=note||!check.subs?.length;
 if(!stop)await queue({...job,due:due+7200000,n:n+1});
 if(check.subs?.length&&Date.now()-due<1800000){
  const payload=JSON.stringify({title:"KASKO YKS",body:note?"Soru defterindeki bir soruyu tekrar etme zamanı.":`Sayaç ${n*2} saat oldu. Biraz su içip kısa bir mola vermek ister misin?`,tag:note?`soru-${id}`:`mola-${id}-${n}`,url:note?"./#defter35":"./"});
  const ok=await Promise.all(check.subs.map(async sub=>{
   try{
    const url=new URL(sub.endpoint);
    if(url.protocol!=="https:"||url.port||!/(^|\.)(fcm\.googleapis\.com|push\.services\.mozilla\.com|push\.apple\.com|notify\.windows\.com|push\.samsunginternet\.com)$/i.test(url.hostname))return true;
    await webpush.sendNotification(sub,payload,{TTL:900,urgency:'high',timeout:8000});return true
   }catch(e){return [404,410].includes(e.statusCode)}
  }));
  if(ok.length&&ok.every(x=>!x))throw Error("Push pending")
 }
 if(!(await server({...job,mode:"done",stop})).ok)throw Error("Commit pending")
});
module.exports=async function(req,res){
 res.setHeader("Cache-Control","no-store");
 if(req.method!=="POST")return res.status(405).end();
 if(!secret||!process.env.VAPID_PUBLIC_KEY||!process.env.VAPID_PRIVATE_KEY)return res.status(503).json({ok:false});
 if(req.headers['x-token']){
  const data=req.body||{};
  if(typeof data.note==='string'){
   if(!/^[dh]\d{1,18}$/.test(data.note)||!Number.isSafeInteger(data.due)||data.due<0)return res.status(400).json({ok:false});
   const params={mode:'note',token:req.headers['x-token'],note:data.note,due:data.due};
   try{
    const r=await server(params);
    if(!r.ok)return res.status(200).json({ok:false,disabled:!!r.disabled});
    if(r.job)await queue(r.job);
    return res.status(200).json({ok:true})
   }catch{return res.status(503).json({ok:false})}
  }
  if(typeof data.running!=='boolean'||!Number.isFinite(data.elapsed))return res.status(400).json({ok:false});
  try{
   const r=await server({mode:'set',token:req.headers['x-token'],running:data.running,start:data.start,elapsed:data.elapsed,revision:data.revision});
   if(!r.ok)return res.status(200).json({ok:false,disabled:!!r.disabled});
   if(r.job)await queue(r.job);
   return res.status(200).json({ok:true})
  }catch{return res.status(503).json({ok:false})}
 }
 const h=new Headers();
 for(const [k,v] of Object.entries(req.headers))if(v!=null)h.set(k,String(v));
 let body=typeof req.body==="string"||Buffer.isBuffer(req.body)?req.body:JSON.stringify(req.body);
 if(body==null&&!req.readableEnded){
  const chunks=[];for await(const chunk of req)chunks.push(Buffer.from(chunk));
  if(chunks.length)body=Buffer.concat(chunks);
 }
 const result=await fire(new Request("https://localhost/api/mola",{method:"POST",headers:h,body}));
 result.headers.forEach((v,k)=>res.setHeader(k,v));
 res.status(result.status).end(await result.text())
};
