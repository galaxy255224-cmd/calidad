# SATEN sehi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas. Ko'rinadigan matnda "seh" yoziladi.

## Nima bu
- `../kley/` ilovasining saten sehi uchun alohida nusxasi (2026-12-26). Hisob-kitob va bo'limlar bir xil: `../kley/CLAUDE.md` ga qarang.
- Havola: https://galaxy255224-cmd.github.io/calidad/saten/
- Mahsulotlar (`APP.prods`): EKONOM, ODDIY, USILENNIY, NAVAL 40 KG. Har biri alohida hisoblanadi. "40 KG" faqat NAVAL nomining qismi.

## Kley'dan farqi (ma'lumotlar aralashmasligi uchun)
- Seh kodi `STN-XXXX-XXXX`; boshqa boshlanishli kod qabul qilinmaydi. Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- `localStorage` kalitlari `saten-*`, Firebase ilova nomi `'saten'` (`fb.js`), kesh `saten-v11` (`sw.js`, har chiqarishda oshiring).
- Asosiy rang zumrad `#0b4f45`, sariq `#ffd400`.
- `img/`: qop.webp (kley qopi rasmidan qayta ishlangan), shpatel2.webp (`../splash.jpg` dan kesilgan, soyasi bilan), devor2.webp, surtma.webp va saten.webp (kod bilan yasalgan). ElevenLabs krediti ishlatilmagan. Rasm almashsa `sw.js` keshini oshiring.
- Ochilish (~3,5 s): shpatel devorni besh surtishda tekislaydi → qop uriladi → yozuv sarlavhaga o'tadi. Tinch varianti (PR 2) rad etilgan, shu ko'rinish qolsin. Telefonda qotgani uchun yengillashtirilgan: **faqat transform/opacity**, har rasm tayyor `<img>` qatlam (surtma qatori `scaleX` bilan ochiladi, shpatel soyasi rasmga qo'shilgan), 3D sahnada qatlamlar `translateZ` bilan ajratilgan, Firebase ochilish boshlangach, `sw.js` esa 4,5 s dan keyin yuklanadi. Yengil variant: `localStorage['saten-intro']='lite'` (notekis o'ynagan qurilmada o'zi yoqiladi). Kadrni tekshirish: `__intro.forEach(a=>{a.pause();a.currentTime=450})`. Eski rasm nomi bilan yangi rasm qo'ymang: rasmlar avval keshdan olinadi.

## Uchala ilova BIR XIL (saten, kley, rodban) — foydalanuvchi so'rovi, 2026-12-26
- `index.html` dagi `UMUMIY-CSS` va `UMUMIY` bo'laklari uchala ilovada bir xil. Birida o'zgartirsangiz: `node tools/bir-xil.mjs <ilova>` qolganlariga ko'chiradi, `node tools/bir-xil.mjs` tekshiradi. Uchalasining `sw.js` keshini oshiring.
- Ilovaga xos narsalar faqat `const APP={...}` da (kod boshi, mahsulotlar `prods`/`addp`/`pv`, eski nomlar `oldp`, ovoz so'zlari `pkw`, qop rasmi, `farq`), rang o'zgaruvchilarida va ochilishda.
- Bo'limlar: Asosiy, Ishchilar, Kiritish, Hisobot, Tahlil, Tarix (+ Sozlama). Foydalanuvchi soddalashtirishni so'rab olib tashlatgan, QAYTARMANG: eski Tahlil (kunlik ustunlar), Asosiy'dagi takror "Sotildi" qutisi/4 katak/tenglama/"Kim nechta chiqardi", ishchining o'tgan oy qatori, Sozlama'dagi mahsulot nomlari oynasi, chiqarilganni ishchisiz "jami" yozish (eski shunday yozuvlar hisobda qoladi).
- Yangi mahsulot: `prods` va `addp` ga yozing, `pv` ni oshiring, `pkw` ga qo'shing.
- Tushum = sotildi × `settings.sotP[tur]` (Sozlama'da yoziladi). Ish haqi = qop × (`narxP[tur]` yoki `narx`).
- `farq` ("narigi dasturdagi sotuv", `t:'yoz'`): faqat rodbanda yoqilgan. Kley'da foydalanuvchi olib tashlatgan, eski yozuvlari bazada turadi.
- Tahlil (`vTahlil`): alebastr ilovasidagi (`../index.html`, `renderCmp`) "Bu safar / O'tgan safar" nusxasi, foydalanuvchi so'ragan. Xaridorlar yo'q, o'rnida mahsulotlar jadvali. Davr tugamagan bo'lsa o'tgan davrning ham shuncha kuni olinadi (`perCmp`, Asosiy bilan bir xil).
- Ishchilar ro'yxatida (saten, kley) "Rodbandagi ishchilarni qo'shish" (`fromRodban`): rodban `settings/main` dan faqat ismlarni o'qiydi, takrorini qo'shmaydi, narxni olmaydi. `autoRodban` ega qurilmasida rodban kodi bor bo'lsa buni bir marta o'zi qiladi (belgisi `settings.fromRodban`).
- Tekshirish: eski va yangi `index.html` ni bir xil soxta yozuvlar bilan ochib, `calcP`/`workerSum` natijalarini solishtiring.

## Asosiy bo'limi ("Bugun" o'rniga, CALIDAD ilovasidagi Asosiy'ga o'xshatib)
- Ombor kartasi: "Omborda hozir" = har turning oxirgi sanalgan qoldig'i + undan keyin chiqarilgani (`stockOf`), "Bugun sotildi" va "Bugun chiqarildi", qoplar uyumi (`pile`, 5-4-3 qator, ko'pi 15 rasm). Joylashuv kley'dagi kartadek (foydalanuvchi so'ragan). Tur tugmalari butun sahifani shu turga o'tkazadi; bo'limga har kirganda "Hammasi" ga qaytadi.
- 15 kunlik / Oylik / Yillik (`per`, `bounds`, `shiftP`, `sumRange`). Davr tugamagan bo'lsa, o'tgan davrning ham shuncha kuni bilan solishtiriladi.
- Tushum = sotildi × `settings.sotP[tur]` (Sozlama, ixtiyoriy, hozirgi narx bilan).
- Pastda kunlik jadval (chiqdi, qoldiq, sotildi, jami), muammo bo'lsa "Tekshiring" qutisi va izohlar.

## Sinash
Playwright bilan `fb.js` ni soxta (mock) qilib.
