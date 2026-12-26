// Firebase ulanishi: ilova shu fayl orqali bazaga yozadi va o'qiydi.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserSessionPersistence,signInAnonymously,onAuthStateChanged} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {initializeFirestore,persistentLocalCache,persistentSingleTabManager,doc,collection,setDoc,getDoc,getDocFromServer,onSnapshot,serverTimestamp,Timestamp} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import {firebaseConfig} from './config.js';

// Alohida nom: shu brauzerdagi Rodban, Kafel kley va CALIDAD ilovalari bilan mahalliy xotira aralashmaydi.
const app=initializeApp(firebaseConfig,'saten');
// Popup/redirect qismisiz: iPhone'da ortiqcha sahifa yuklamaydi, tezroq ulanadi.
const auth=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence,browserSessionPersistence]});
let fs;
try{fs=initializeFirestore(app,{localCache:persistentLocalCache({tabManager:persistentSingleTabManager({forceOwnership:true})})})}
catch(e){fs=initializeFirestore(app,{})}

// Telefon xotirasi sekin ochilsa ham ilova qotib qolmasligi uchun vaqt chegarasi.
const limit=(p,ms)=>Promise.race([p,new Promise((_,rej)=>setTimeout(()=>rej(new Error('timeout')),ms))]);
async function user(){
  const u=await limit(new Promise(res=>{const un=onAuthStateChanged(auth,x=>{un();res(x)})}),15000);
  return u||(await limit(signInAnonymously(auth),15000)).user;
}
const wrap=s=>({exists:s.exists(),id:s.id,data:()=>s.data({serverTimestamps:'estimate'})});

async function connect(shop){
  const u=await user();
  const base='shops/'+shop+'/';
  return {
    uid:u.uid,
    serverTs:serverTimestamp,
    ts:(s,n)=>new Timestamp(s,n),
    doc:p=>{const r=doc(fs,base+p);return {
      get:async()=>wrap(await getDoc(r)),
      set:v=>setDoc(r,v),
      onSnapshot:(cb,eb)=>onSnapshot(r,s=>cb(wrap(s)),eb)
    }},
    collection:p=>({onSnapshot:(cb,eb)=>onSnapshot(collection(fs,base+p),s=>cb({docs:s.docs.map(wrap),fromCache:s.metadata.fromCache}),eb)}),
    exists:async p=>(await getDocFromServer(doc(fs,base+p))).exists(),
    isOwner:async()=>{try{return (await getDoc(doc(fs,base+'owners/'+u.uid))).exists()}catch(e){return false}},
    claim:pin=>setDoc(doc(fs,base+'owners/'+u.uid),{pin}),
    setPin:pin=>setDoc(doc(fs,base+'private/owner'),{pin})
  };
}
window.__fbResolve({connect});
