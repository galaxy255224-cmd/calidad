# KAFEL KLEY sehi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas. Ko'rinadigan matnda "seh" yoziladi.

## Nima bu
- `../rodban/` ilovasining kafel kley sehi uchun alohida nusxasi (2026-12-26 dagi rodban-v14 dan). Hisob-kitob va bo'limlar bir xil: `../rodban/CLAUDE.md` ga qarang.
- Havola: https://galaxy255224-cmd.github.io/calidad/kley/
- Mahsulotlar (`DEFP`): ODDIY, EKONOM, USILENNIY, NALIVNOY POL, GRANIT KLEY, NAVAL 40 KG. Har biri alohida hisoblanadi.

## Rodbandan farqi (ma'lumotlar aralashmasligi uchun)
- Seh kodi `KLY-XXXX-XXXX`; boshqa boshlanishli kod qabul qilinmaydi. Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- `localStorage` kalitlari `kley-*`, Firebase ilova nomi `'kley'` (`fb.js`), kesh `kley-v7` (`sw.js`, har chiqarishda oshiring).
- `sw.js` faqat `kley-` bilan boshlanadigan eski keshlarni o'chiradi: bitta domenda boshqa ilovalar ham bor.
- Asosiy rang ko'k `#0f3f66`, sariq `#ffd400`. Qop rasmi (`window.BAG`) va ikonkalar o'ziniki.
- `img/`: qop.webp, kafel.webp (marmar, kirish ekranida) — Google Gemini yasagan (ElevenLabs konnektori orqali). taroq.webp: o'sha Gemini yelim suratidan to'g'rilangan, takrorlanadigan 7 qirra. shpatel.webp: dastasi `../saten/img/shpatel.webp` dan, tishli tig'i kod bilan. devor.webp: saten'dan. Rasm almashsa `sw.js` keshini oshiring: rasmlar avval keshdan olinadi.
- Ochilish (~3,8 s) ataylab TINCH, foydalanuvchi shunday so'ragan (saten ochilishi namuna): tishli shpatel kleyni bir marta sekin taraydi → yumshoq almashib qop va yozuv → ilova. Silkinish, zarba, uchadigan bo'lak qo'shmang. Faqat transform va opacity: boshqa usul telefonda va kompyuterda qotgan. Ilova `FREE` gacha chizilmaydi (`__introBusy`), rasmlar 2,5 s da kelmasa ochilishsiz kiradi. Kadrni tekshirish: `__intro.forEach(a=>{a.pause();a.currentTime=900})`. Eski variantlar: harakatli `0c86447`, plitkali `d4e7dfc`.

## Rodbandan farqi (ishlashi)
- "Narigi dasturdagi sotuv" va farq YO'Q (foydalanuvchi so'rovi bilan olib tashlangan). Eski `t:'yoz'` yozuvlar bazada qoladi, lekin `live()` ularni chiqarib tashlaydi.
- Kiritish'da "Sotildi" darhol hisoblanadi (`soldNow`, `soldBox`), ovoz/matn natijasida ham.
- Oldingi qoldiq bo'lmasa, "Kechagi qoldiq" so'raladi va kecha sanasi bilan oddiy `qol` yozuvi bo'lib saqlanadi. Ovozda: "kechagi qoldiq 500".
- Yangi tur qo'shilsa: `DEFP` va `ADDP` ga yozing, `PV` ni oshiring (ro'yxati saqlangan sehlarga ham chiqishi uchun).

## Asosiy bo'limi (oldingi "Bugun" o'rnida, foydalanuvchi so'rovi: alebastr ilovasining Asosiy'siga o'xshash)
- `vAsosiy`: katta karta (omborda hozir = har turning oxirgi qoldig'i + keyin chiqarilgani, qoplar uyumi `pile`), davr (`per`: 15 kunlik/oylik/yillik), ko'rsatkichlar, pastda "Kunma-kun" (oldingi Bugun'dagi kunlik hisob). Eski `#bugun` havolasi Asosiy'ga tushadi.
- Davr tugamagan bo'lsa, oldingi davrning ham shuncha kuni bilan solishtiriladi (`perRanges`).
- Tushum YO'Q: ilovada sotuv narxi yo'q, `narx` ishchi haqi. Uni tushum deb ko'rsatmang.
- Shu bo'lim qayta chizilganda (`main.same`) kirish harakatlari takrorlanmaydi.

## Sinash
Playwright bilan `fb.js` ni soxta (mock) qilib.
