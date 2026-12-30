// Har kecha Telegram'ga kunlik xulosa yuboradi (GitHub Actions orqali ishga tushadi).
// Kerakli maxfiy kalitlar (repo Settings → Secrets → Actions): TG_TOKEN, TG_CHAT, CALIDAD_SHOP
import {readFileSync} from 'node:fs';
const cfg=readFileSync(new URL('../config.js',import.meta.url),'utf8');
const KEY=cfg.match(/apiKey:\s*"([^"]+)"/)[1],PROJ=cfg.match(/projectId:\s*"([^"]+)"/)[1];
const {TG_TOKEN,TG_CHAT,CALIDAD_SHOP:SHOP,DRY_RUN}=process.env;
const tg=(m,b)=>fetch(`https://api.telegram.org/bot${TG_TOKEN}/${m}`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)}).then(r=>r.json());

if(!DRY_RUN&&!TG_TOKEN){console.log('TG_TOKEN yo\'q');process.exit(1)}
if(!DRY_RUN&&!TG_CHAT){ // chat ID ni topib, foydalanuvchiga Telegram'ning o'zida yuboradi
  const u=await tg('getUpdates',{});const ids=[...new Set((u.result||[]).map(x=>(x.message||x.my_chat_member||{}).chat?.id).filter(Boolean))];
  if(!ids.length){console.log('Botga Telegram\'da /start yozing va qayta ishga tushiring.');process.exit(1)}
  for(const id of ids)await tg('sendMessage',{chat_id:id,text:`✅ Bot ulandi!\nSizning chat ID: ${id}\n\nBu raqamni GitHub'da TG_CHAT nomi bilan saqlang.`});
  console.log('Chat ID yuborildi');process.exit(0)}
if(!SHOP){console.log('CALIDAD_SHOP yo\'q');process.exit(1)}

const tok=(await (await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=${KEY}`,{method:'POST',headers:{'content-type':'application/json'},body:'{"returnSecureToken":true}'})).json()).idToken;
const H={authorization:'Bearer '+tok,'content-type':'application/json'};
const base=`https://firestore.googleapis.com/v1/projects/${PROJ}/databases/(default)/documents/shops/${SHOP}`;
const val=v=>v==null?null:'stringValue' in v?v.stringValue:'integerValue' in v?Number(v.integerValue):'doubleValue' in v?v.doubleValue:'booleanValue' in v?v.booleanValue:'nullValue' in v?null:'arrayValue' in v?(v.arrayValue.values||[]).map(val):'mapValue' in v?obj(v.mapValue.fields||{}):'timestampValue' in v?v.timestampValue:null;
const obj=f=>Object.fromEntries(Object.entries(f).map(([k,v])=>[k,val(v)]));
const num=x=>Number(x)||0,fmt=n=>Math.round(n).toLocaleString('ru-RU').replace(/,/g,' ');
const now=new Date(Date.now()+5*3600e3),today=now.toISOString().slice(0,10),mk=today.slice(0,7);
const from=new Date(now.getTime()-62*864e5).toISOString().slice(0,10);
const st=await (await fetch(`${base}/settings/main`,{headers:H})).json(),S=st.fields?obj(st.fields):{};
const q=await (await fetch(`${base}:runQuery`,{method:'POST',headers:H,body:JSON.stringify({structuredQuery:{from:[{collectionId:'reports'}],where:{fieldFilter:{field:{fieldPath:'date'},op:'GREATER_THAN_OR_EQUAL',value:{stringValue:from}}}}})})).json();
const all=q.filter(x=>x.document).map(x=>obj(x.document.fields)).filter(r=>!r.deleted&&r.gips==null&&!r.gipsEnd).map(r=>r.gMade!==undefined||r.gStock!==undefined||(r.createdAt||0)>=Date.parse('2026-12-31T00:00:00+05:00')?r:{...r,made:0,stock:null,gMade:num(r.made),gStock:r.stock,sales:(r.sales||[]).map(x=>({...x,p:'g'}))});
const T=all.filter(r=>r.date===today),W=T.filter(r=>!r.check);
const made=T.reduce((s,r)=>s+num(r.made),0),gMade=T.reduce((s,r)=>s+num(r.gMade),0),sales=T.flatMap(r=>r.sales||[]),aS=sales.filter(x=>x.p!=='g'),gS=sales.filter(x=>x.p==='g'),sold=aS.reduce((s,x)=>s+num(x.qty),0),gSold=gS.reduce((s,x)=>s+num(x.qty),0),sum=sales.reduce((s,x)=>s+num(x.qty)*num(x.price),0);
const gStT=all.filter(r=>r.date===today&&r.gStock!=null&&r.gStock!=='').pop();
const withStock=all.filter(r=>r.stock!=null&&r.stock!=='').sort((a,b)=>a.date.localeCompare(b.date)||(a.createdAt||0)-(b.createdAt||0));
const st0=withStock.filter(r=>r.date<today).pop(),stT=withStock.filter(r=>r.date===today).pop();
const who=[...new Set(W.map(r=>r.worker).filter(Boolean))],absent=(S.workers||[]).filter(w=>!who.some(x=>x.toLowerCase()===w.toLowerCase()));
const L=[`📊 CALIDAD — ${today.slice(8)}.${today.slice(5,7)} kunlik xulosa`,''];
if(!W.length)L.push('⚠️ Bugun hisobot yozilmagan!');
else{L.push(`🟨 Albaster: chiqdi ${fmt(made)} · sotildi ${fmt(sold)} qop`);if(gMade||gSold||gStT)L.push(`⬜ Gips: chiqdi ${fmt(gMade)} · sotildi ${fmt(gSold)} qop${gStT?` · qoldiq ${fmt(num(gStT.gStock))}`:''}`);L.push(`💰 Tushum: ${fmt(sum)} so'm`);
  if(stT)L.push(`📦 Albaster qoldig'i: ${fmt(num(stT.stock))} qop`);
  if(stT&&st0){const mv=all.filter(r=>r.date>st0.date&&r.date<=today),exp=num(st0.stock)+mv.reduce((s,r)=>s+num(r.made),0)-mv.flatMap(r=>r.sales||[]).reduce((s,x)=>s+num(x.qty),0),miss=exp-num(stT.stock);
    if(miss>0)L.push(`🚨 Omborda ${fmt(miss)} qop kam! (bo'lishi kerak ${fmt(exp)})`);}
  if(sales.length)L.push('','Xaridorlar:',...sales.filter(x=>num(x.qty)).map(x=>`• ${x.buyer||'Ismsiz'} — ${fmt(num(x.qty))} qop${x.p==='g'?' (gips)':''}`));}
L.push('',`👷 Yozdi: ${who.join(', ')||'—'}`);if(absent.length)L.push(`🚫 Kelmadi: ${absent.join(', ')}`);
if(num(S.plan)){const mm=all.filter(r=>r.date.startsWith(mk)).reduce((s,r)=>s+num(r.made),0);L.push('',`🎯 Oylik reja: ${fmt(mm)} / ${fmt(S.plan)} qop (${Math.round(mm/S.plan*100)}%)`)}
const text=L.join('\n');
if(DRY_RUN){console.log(text);process.exit(0)}
const r=await tg('sendMessage',{chat_id:TG_CHAT,text});console.log(r.ok?'Yuborildi':'Xato: '+r.description);if(!r.ok)process.exit(1);
