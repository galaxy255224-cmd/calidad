// saten, kley va rodban ilovalari bir xil bo'lib tursin: UMUMIY bo'laklarni bittasidan qolganlariga ko'chiradi.
// Tekshirish: node tools/bir-xil.mjs        Ko'chirish: node tools/bir-xil.mjs saten
import {readFileSync,writeFileSync} from 'node:fs';
const APPS=['saten','kley','rodban'],RE=[/\/\* UMUMIY-CSS[\s\S]*?\/\* \/UMUMIY-CSS \*\//,/<!-- UMUMIY[\s\S]*?<!-- \/UMUMIY -->/];
const file=a=>new URL(`../${a}/index.html`,import.meta.url),src=process.argv[2];
if(src&&!APPS.includes(src))throw new Error('Ilova: '+APPS.join(', '));
const T=Object.fromEntries(APPS.map(a=>[a,readFileSync(file(a),'utf8')]));
const part=(a,re)=>{const m=T[a].match(re);if(!m)throw new Error(a+': UMUMIY belgisi topilmadi');return m[0]};
let diff=0;
for(const a of APPS){let t=T[a];for(const re of RE){const p=part(src||APPS[0],re);if(part(a,re)!==p){diff++;console.log(a,src?'yangilandi':'farq qiladi');t=t.replace(re,()=>p)}}
  if(src&&t!==T[a])writeFileSync(file(a),t)}
if(!diff)console.log('Uchalasi bir xil');else if(!src)process.exit(1);
