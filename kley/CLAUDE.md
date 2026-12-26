# KAFEL KLEY sehi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas. Ko'rinadigan matnda "seh" yoziladi.

## Nima bu
- `../rodban/` ilovasining kafel kley sehi uchun alohida nusxasi (2026-12-26 dagi rodban-v14 dan). Hisob-kitob va bo'limlar bir xil: `../rodban/CLAUDE.md` ga qarang.
- Havola: https://galaxy255224-cmd.github.io/calidad/kley/
- Mahsulotlar (`DEFP`): ODDIY, EKONOM, USILENNIY, NALIVNOY POL, GRANIT KLEY, NAVAL 40 KG. Har biri alohida hisoblanadi.

## Rodbandan farqi (ma'lumotlar aralashmasligi uchun)
- Seh kodi `KLY-XXXX-XXXX`; boshqa boshlanishli kod qabul qilinmaydi. Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- `localStorage` kalitlari `kley-*`, Firebase ilova nomi `'kley'` (`fb.js`), kesh `kley-v5` (`sw.js`, har chiqarishda oshiring).
- `sw.js` faqat `kley-` bilan boshlanadigan eski keshlarni o'chiradi: bitta domenda boshqa ilovalar ham bor.
- Asosiy rang ko'k `#0f3f66`, sariq `#ffd400`. Qop rasmi (`window.BAG`) va ikonkalar o'ziniki.
- `img/`: qop.webp, kafel.webp (marmar), kley.webp (yelim) — Google Gemini (Nano Banana 3, ElevenLabs konnektori orqali) yasagan. Rasm almashsa `sw.js` keshini oshiring: rasmlar avval keshdan olinadi.
- Ochilish (motion dizayn, ~3,1 s): `index.html` dagi bitta vaqt chizig'i (Web Animations). Birinchi varianti telefon va kompyuterda qotgan, sababi: clip-path/letter-spacing/50 ta 3D qatlam har kadrda qayta chizilgan va ilova ostida ma'lumot chizilgan. Shuning uchun: **faqat transform va opacity**, ilova `FREE` gacha chizilmaydi (`__introBusy`), rasmlar decode bo'lgach boshlanadi, 2,5 s da kelmasa ochilishsiz kiradi. Yengil variant: `localStorage['kley-intro']='lite'` (kuchsiz yoki notekis o'ynagan qurilmada o'zi yoqiladi). Kadrni tekshirish: `__intro.forEach(a=>{a.pause();a.currentTime=1300})`. Undan oldingi (plitkali) ochilish: `d4e7dfc`.

## Rodbandan farqi (ishlashi)
- "Narigi dasturdagi sotuv" va farq YO'Q (foydalanuvchi so'rovi bilan olib tashlangan). Eski `t:'yoz'` yozuvlar bazada qoladi, lekin `live()` ularni chiqarib tashlaydi.
- Kiritish'da "Sotildi" darhol hisoblanadi (`soldNow`, `soldBox`), ovoz/matn natijasida ham.
- Oldingi qoldiq bo'lmasa, "Kechagi qoldiq" so'raladi va kecha sanasi bilan oddiy `qol` yozuvi bo'lib saqlanadi. Ovozda: "kechagi qoldiq 500".
- Yangi tur qo'shilsa: `DEFP` va `ADDP` ga yozing, `PV` ni oshiring (ro'yxati saqlangan sehlarga ham chiqishi uchun).

## Sinash
Playwright bilan `fb.js` ni soxta (mock) qilib.
