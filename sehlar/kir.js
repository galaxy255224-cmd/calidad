// Bitta login va parol bilan to'rtala sehga kirish.
// Seh kodlari va PIN'lar bazada SHIFRLANGAN turadi (shops/VLT-.../settings/main). Yozuv manzili ham, shifr kaliti ham kod+paroldan
// hisoblanadi (PBKDF2), shuning uchun parolni bilmagan odam yozuvni topa ham, o'qiy ham olmaydi. Parol hech qayerda saqlanmaydi.
// Baza qoidalari (firestore.rules) o'zgarmagan: ega huquqi har sehda PIN bilan olinadi, buni shu fayl o'zi qiladi.
const SDK='https://www.gstatic.com/firebasejs/10.12.2/';
export const SEH={calidad:{n:'Alebastr'},rodban:{n:'Rodban',k:'RDB'},kley:{n:'Kafel kley',k:'KLY'},saten:{n:'Saten',k:'STN'}};
const IDS=Object.keys(SEH),APPN={calidad:'[DEFAULT]',rodban:'[DEFAULT]',kley:'kley',saten:'saten'}; // har ilovaning fb.js idagi nomi
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
export const norm=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').replace(/^(...)(....)(....)$/,'$1-$2-$3');
export const sess=()=>{try{return JSON.parse(ls.get('sehlar-sess')||'null')}catch(e){return null}};
export const kodi=id=>ls.get(id+'-shop')||'';
class Xato extends Error{constructor(t,id){super(t);this.uz=1;this.id=id}}
const T=(p,ms=20000)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms))]);
const rad=e=>e&&e.code==='permission-denied';
const ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const rnd=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>ABC[b%ABC.length]).join('');
const b64=u=>btoa(String.fromCharCode(...u)),un64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0)),hex=u=>[...u].map(b=>b.toString(16).padStart(2,'0')).join('');

/* ---------- shifr ---------- */
export async function kalit(kod,parol){
  const e=new TextEncoder(),m=await crypto.subtle.importKey('raw',e.encode(parol.trim().normalize('NFKC')),'PBKDF2',false,['deriveBits']);
  const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-512',salt:e.encode('sehlar-v1|'+kod.trim().toLowerCase().normalize('NFKC').replace(/\s+/g,' ')),iterations:210000},m,512));
  return {id:'VLT-'+hex(b.slice(0,16)),pin:hex(b.slice(16,32)),key:b64(b.slice(32))};
}
const aes=k=>crypto.subtle.importKey('raw',un64(k),'AES-GCM',false,['encrypt','decrypt']);
export async function yop(v,data){const iv=crypto.getRandomValues(new Uint8Array(12));
  return {v:1,at:Date.now(),iv:b64(iv),ct:b64(new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await aes(v.key),new TextEncoder().encode(JSON.stringify(data)))))}}
export const och=async(v,d)=>JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:un64(d.iv)},await aes(v.key),un64(d.ct))));

/* ---------- baza ---------- */
let M=null;const C={};
const mod=()=>M||(M=Promise.all([import(SDK+'firebase-app.js'),import(SDK+'firebase-auth.js'),import(SDK+'firebase-firestore.js'),import('../config.js')]).catch(e=>{M=null;throw e}));
// Har ilova bazaga o'z nomi bilan ulanadi (fb.js). Ega huquqi o'sha nomga beriladi, shuning uchun bu yerda ham xuddi shu nomlar.
const ul=n=>C[n]||(C[n]=(async()=>{const [A,U,F,{firebaseConfig}]=await mod();
  const app=n==='[DEFAULT]'?A.initializeApp(firebaseConfig):A.initializeApp(firebaseConfig,n);
  const auth=U.initializeAuth(app,{persistence:[U.indexedDBLocalPersistence,U.browserLocalPersistence,U.browserSessionPersistence]}),fs=F.initializeFirestore(app,{});
  await auth.authStateReady();const uid=(auth.currentUser||(await U.signInAnonymously(auth)).user).uid;
  const d=(s,p)=>F.doc(fs,'shops/'+s+'/'+p);
  return {read:async s=>{const x=await T(F.getDocFromServer(d(s,'settings/main')));return x.exists()?x.data():null},
    write:(s,v)=>T(F.setDoc(d(s,'settings/main'),v)),
    egami:async s=>(await T(F.getDocFromServer(d(s,'owners/'+uid)))).exists(),
    claim:(s,pin)=>T(F.setDoc(d(s,'owners/'+uid),{pin})),
    setPin:(s,pin)=>T(F.setDoc(d(s,'private/owner'),{pin})),
    drop:s=>T(F.deleteDoc(d(s,'owners/'+uid)),6000)}})().catch(e=>{delete C[n];throw e}));
const seh=id=>ul(APPN[id]);
// Shu qurilmani ega qiladi. true = ega, false = PIN to'g'ri kelmadi
async function ega(c,s,pin){if(await c.egami(s))return true;if(!pin)return false;try{await c.claim(s,pin);return true}catch(e){if(rad(e))return false;throw e}}
async function egaYoki(c,s,pin){if(await ega(c,s,pin))return true;try{await c.setPin(s,pin);await c.claim(s,pin);return true}catch(e){if(rad(e))return false;throw e}} // PIN hali qo'yilmagan bo'lsa qo'yadi
async function yoz(v,data){const c=await ul('[DEFAULT]');if(!await egaYoki(c,v.id,v.pin))throw new Xato('Bu login va parolni olib bo\'lmadi. Boshqa parol tanlang.');await c.write(v.id,await yop(v,data))}
async function bekor(v){const c=await ul('[DEFAULT]');if(await ega(c,v.id,v.pin))await c.write(v.id,{gone:true,at:Date.now()})}
async function oqi(v){const d=await (await ul('[DEFAULT]')).read(v.id);return !d||d.gone?null:och(v,d)}

/* ---------- qurilma ---------- */
// Kodlarni ilovalar o'qiydigan joyga yozadi va huquqni to'g'rilaydi. Ega bo'lolmagan sehlar ro'yxatini qaytaradi
async function ulash(v,x,kod){const r=x.r,yoq=[];
  await Promise.all(IDS.map(async id=>{const s=x.s[id];if(!s)return;const c=await seh(id);
    if(r==='ega'){if(!await ega(c,s.c,s.p))yoq.push(id)}else if(await c.egami(s.c))await c.drop(s.c)}));
  IDS.forEach(id=>{const s=x.s[id];if(s)ls.set(id+'-shop',s.c);else ls.del(id+'-shop')});
  ls.set('sehlar-sess',JSON.stringify({r,kod,...v}));return yoq}
function tozala(){IDS.forEach(id=>{ls.del(id+'-shop');ls.del(id+'-codes')});ls.del('sehlar-sess');
  // ko'chirma nusxalar ham ketadi; hali yuborilmagan yozuvlar (calidad-pending-*) qoladi
  try{Object.keys(localStorage).filter(k=>/^(calidad|rodban|kley|saten)-cache-/.test(k)).forEach(ls.del)}catch(e){}}

export async function kirish(kod,parol){if(!kod.trim()||!parol.trim())throw new Xato('Login va parolni yozing.');
  const v=await kalit(kod,parol),x=await oqi(v);if(!x)throw new Xato('Login yoki parol noto\'g\'ri.');return ulash(v,x,kod.trim())}
export async function chiqish(){
  const s=sess(),k=IDS.map(id=>[id,kodi(id)]);tozala(); // avval qurilma tozalanadi, keyin bazadagi ega huquqi olinadi
  if(s&&s.r==='ega')await Promise.all(k.map(async([id,c])=>{if(c)try{await (await T(seh(id),6000)).drop(c)}catch(e){}}))}
export const ichi=()=>oqi(sess());

// Birinchi sozlash yoki o'zgartirish. q: {id:{c,p,yangi}}. Har kodni va PIN'ni tekshiradi, keyingina saqlaydi
export async function ornat(kod,parol,q,bosqich=()=>{}){
  if(kod.trim().length<3)throw new Xato('Login kamida 3 ta belgi bo\'lsin.');if(parol.trim().length<6)throw new Xato('Parol kamida 6 ta belgi bo\'lsin.');
  const eski=sess(),v=await kalit(kod,parol),bor=await oqi(v);
  if(bor&&(!eski||eski.id!==v.id)){if(eski)throw new Xato('Bu login va parol band. Boshqa parol tanlang.');return ulash(v,bor,kod.trim())} // oldin o'rnatilgan: shunchaki kiradi
  let w=null;if(eski&&eski.r==='ega'){const x=await oqi(eski);w=x&&x.w||null}
  const s={};
  for(const id of IDS){const y=q[id]||{},n=SEH[id];if(!y.yangi&&!String(y.c||'').trim())continue;bosqich(n.n+' tekshirilmoqda…');
    const c=await seh(id);let k=norm(y.c),p=String(y.p||'').trim();
    if(y.yangi){k=norm(n.k+rnd(8));p=rnd(12);await c.setPin(k,p);await c.claim(k,p);await c.write(k,{narx:0,workers:[]});s[id]={c:k,p};continue}
    const xato=t=>{throw new Xato(n.n+': '+t,id)};
    if(k.length<8)xato('seh kodi to\'liq emas.');
    const boshqa=IDS.find(j=>j!==id&&SEH[j].k&&k.startsWith(SEH[j].k+'-'));if(boshqa)xato('bu '+SEH[boshqa].n+' sehining kodi.');
    if((id==='kley'||id==='saten')&&!k.startsWith(n.k+'-'))xato('kod '+n.k+'- bilan boshlanadi.');
    if(!await c.read(k))xato('bunday seh kodi topilmadi.');
    if(await c.egami(k)){p=p||rnd(12);await c.setPin(k,p)} // qurilma allaqachon ega: PIN yozilmasa yangisi qo'yiladi
    else if(p){if(!await egaYoki(c,k,p))xato('PIN noto\'g\'ri.')}
    else xato('ega PIN\'ini ham yozing.');
    s[id]={c:k,p}}
  if(!Object.keys(s).length)throw new Xato('Kamida bitta sehning kodini yozing.');
  bosqich('Saqlanmoqda…');const x={r:'ega',s,w};
  await yoz(v,x);if(w)await yoz(w,ishchi(s));
  const yoq=await ulash(v,x,kod.trim());if(eski&&eski.r==='ega'&&eski.id!==v.id)await bekor(eski).catch(()=>{});return yoq}
const ishchi=s=>({r:'ishchi',s:Object.fromEntries(Object.entries(s).map(([i,y])=>[i,{c:y.c}]))}); // PIN'siz: ega bo'limlari yopiq

// Ishchilar uchun alohida kod va parol: hisobot yozadi, narx va sozlamani o'zgartira olmaydi. kod=null bo'lsa o'chiradi
export async function ishchiKirish(kod,parol){const me=sess(),x=await oqi(me);if(!x)throw new Xato('Qayta kiring.');const old=x.w;let w=null;
  if(kod!=null){if(kod.trim().length<3)throw new Xato('Login kamida 3 ta belgi bo\'lsin.');if(parol.trim().length<6)throw new Xato('Parol kamida 6 ta belgi bo\'lsin.');
    w={...await kalit(kod,parol),kod:kod.trim()};if(w.id===me.id||(!old||old.id!==w.id)&&await oqi(w))throw new Xato('Bu login va parol band. Boshqasini tanlang.');await yoz(w,ishchi(x.s))}
  await yoz(me,{...x,w});if(old&&(!w||old.id!==w.id))await bekor(old);return w}

// Ochilganda orqada: parol almashgan bo'lsa chiqaradi, seh kodlari o'zgargan bo'lsa yangilaydi. true = chiqarildi
export async function tekshir(){const s=sess();if(!s)return false;const x=await oqi(s);if(!x){await chiqish();return true}
  if(IDS.some(id=>kodi(id)!==(x.s[id]?x.s[id].c:'')))await ulash({id:s.id,pin:s.pin,key:s.key},x,s.kod);return false}
export const xatoMatni=e=>e&&e.uz?e.message:'Internetga ulanib bo\'lmadi. Qayta urinib ko\'ring.';
