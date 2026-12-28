// "Sehlar" uchun login va parolni ega o'rniga o'rnatadi (sehlar/kir.js dagi "ornat" ning o'zi, faqat REST orqali).
// Ishlatish: node tools/login-ornat.mjs /tmp/kir.json [--sinov]      (--sinov: hammasini tekshiradi, login yozilmaydi)
// JSON: {"login":"..","parol":"..","sehlar":{"calidad":{"c":"CAL-..","p":"PIN"},"rodban":{..},"kley":{..},"saten":{..}},"ishchi":{"login":"..","parol":".."}}
// Fayl repodan tashqarida tursin va ishlatgach o'chirilsin: repo ochiq. Skript kod, PIN va parolni ekranga chiqarmaydi.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {kalit,yop,och,norm,SEH} from '../sehlar/kir.js';
import {firebaseConfig as cfg} from '../config.js';
const [fayl,sinov]=[process.argv[2],process.argv.includes('--sinov')],EM=process.env.EMULATOR; // EMULATOR=1: mahalliy Firebase emulator
if(resolve(fayl).startsWith(resolve(new URL('..',import.meta.url).pathname)+'/'))throw new Error('Fayl repo ichida turmasin');
const q=JSON.parse(readFileSync(fayl,'utf8')),DB=`projects/${cfg.projectId}/databases/(default)/documents`;
const FS=(EM?'http://127.0.0.1:8080':'https://firestore.googleapis.com')+'/v1/'+DB+'/',ID=(EM?'http://127.0.0.1:9099/':'https://')+'identitytoolkit.googleapis.com/v1/accounts:';
const post=async(u,b)=>{const r=await fetch(u,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});if(!r.ok)throw new Error('auth '+r.status+' '+(await r.text()).slice(0,200));return r.json()};
const me=await post(ID+'signUp?key='+cfg.apiKey,{returnSecureToken:true}),H={authorization:'Bearer '+me.idToken,'content-type':'application/json'};
const val=v=>typeof v==='boolean'?{booleanValue:v}:typeof v==='number'?{integerValue:String(v)}:Array.isArray(v)?{arrayValue:{values:v.map(val)}}:{stringValue:v};
// true = bo'ldi, false = qoida ruxsat bermadi; boshqa xato to'xtatadi
const set=async(p,o)=>{const r=await fetch(FS+p,{method:'PATCH',headers:H,body:JSON.stringify({fields:Object.fromEntries(Object.entries(o).map(([k,v])=>[k,val(v)]))})});if(r.ok)return true;if(r.status===403)return false;throw new Error('yozish '+r.status)};
const get=async p=>{const r=await fetch(FS+p,{headers:H});if(r.status===404)return null;if(!r.ok)throw new Error('o\'qish '+r.status);const f=(await r.json()).fields||{};return Object.fromEntries(Object.entries(f).map(([k,v])=>[k,Object.values(v)[0]]))};
const egalar=[];const claim=async(s,pin)=>{const y=await set(`shops/${s}/owners/${me.localId}`,{pin});if(y)egalar.push(s);return y};
const yoz=async(v,d)=>{if(!await claim(v.id,v.pin)&&!(await set(`shops/${v.id}/private/owner`,{pin:v.pin})&&await claim(v.id,v.pin)))throw new Error('login yozilmadi');if(!await set(`shops/${v.id}/settings/main`,await yop(v,d)))throw new Error('login yozilmadi')};
const bosh=async v=>{const d=await get(`shops/${v.id}/settings/main`);return !d||!!d.gone};
let xato=0;const de=(b,t)=>{if(!b)xato++;console.log(b?'✓':'✗',t)};
try{
  const s={};if(q.login.trim().length<3||q.parol.trim().length<6)throw new Error('Login kamida 3, parol kamida 6 belgi');
  for(const id of Object.keys(SEH)){const y=q.sehlar[id];if(!y){console.log('-',SEH[id].n,'berilmagan');continue}
    const k=norm(y.c),p=String(y.p||'').trim();
    if(id!=='calidad'&&!k.startsWith(SEH[id].k+'-')){de(false,SEH[id].n+': kod '+SEH[id].k+'- bilan boshlanishi kerak');continue}
    if(!await get(`shops/${k}/settings/main`)){de(false,SEH[id].n+': bunday kod topilmadi');continue}
    if(!p||!await claim(k,p)){de(false,SEH[id].n+(p?': kod to\'g\'ri, PIN noto\'g\'ri (yoki PIN hech qo\'yilmagan)':': PIN berilmagan'));continue}
    s[id]={c:k,p};de(true,SEH[id].n+': kod va PIN to\'g\'ri')}
  const v=await kalit(q.login,q.parol),w=q.ishchi?{...await kalit(q.ishchi.login,q.ishchi.parol),kod:q.ishchi.login.trim()}:null;
  de(await bosh(v),'login bo\'sh');if(w)de(w.id!==v.id&&await bosh(w),'ishchilar logini bo\'sh');
  if(xato)console.log('Xato bor: hech narsa yozilmadi');else if(sinov)console.log('Hammasi joyida (sinov, yozilmadi)');
  else{await yoz(v,{r:'ega',s,w});if(w)await yoz(w,{r:'ishchi',s:Object.fromEntries(Object.entries(s).map(([i,y])=>[i,{c:y.c}]))});
    const x=await och(v,await get(`shops/${v.id}/settings/main`));de(Object.keys(x.s).length===Object.keys(s).length,'login o\'rnatildi va qayta o\'qildi: '+Object.keys(x.s).map(i=>SEH[i].n).join(', '))}
}finally{for(const s of egalar)await fetch(FS+`shops/${s}/owners/${me.localId}`,{method:'DELETE',headers:H});await post(ID+'delete?key='+cfg.apiKey,{idToken:me.idToken}).catch(()=>{})} // skriptning o'zi ega bo'lib qolmaydi
process.exitCode=xato?1:0;
