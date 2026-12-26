# KAFEL KLEY sehi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas. Ko'rinadigan matnda "seh" yoziladi.

## Nima bu
- `../rodban/` ilovasining kafel kley sehi uchun alohida nusxasi (2026-12-26 dagi rodban-v14 dan). Hisob-kitob va bo'limlar bir xil: `../rodban/CLAUDE.md` ga qarang.
- Havola: https://galaxy255224-cmd.github.io/calidad/kley/
- Mahsulotlar (`APP.prods`): ODDIY, EKONOM, USILENNIY, NALIVNOY POL, GRANIT KLEY, NAVAL 40 KG. Har biri alohida hisoblanadi.

## Rodbandan farqi (ma'lumotlar aralashmasligi uchun)
- Seh kodi `KLY-XXXX-XXXX`; boshqa boshlanishli kod qabul qilinmaydi. Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- `localStorage` kalitlari `kley-*`, Firebase ilova nomi `'kley'` (`fb.js`), kesh `kley-v12` (`sw.js`, har chiqarishda oshiring).
- `sw.js` faqat `kley-` bilan boshlanadigan eski keshlarni o'chiradi: bitta domenda boshqa ilovalar ham bor.
- Asosiy rang ko'k `#0f3f66`, sariq `#ffd400`. Qop rasmi (`window.BAG`) va ikonkalar o'ziniki.
- `img/`: qop.webp, kafel.webp (marmar, kirish ekranida) — Google Gemini yasagan (ElevenLabs konnektori orqali). taroq.webp: o'sha Gemini yelim suratidan to'g'rilangan, takrorlanadigan 7 qirra. shpatel.webp: dastasi `../saten/img/shpatel.webp` dan, tishli tig'i kod bilan. devor.webp: saten'dan. Rasm almashsa `sw.js` keshini oshiring: rasmlar avval keshdan olinadi.
- Ochilish (~3,8 s) ataylab TINCH, foydalanuvchi shunday so'ragan (saten ochilishi namuna): tishli shpatel kleyni bir marta sekin taraydi → yumshoq almashib qop va yozuv → ilova. Silkinish, zarba, uchadigan bo'lak qo'shmang. Faqat transform va opacity: boshqa usul telefonda va kompyuterda qotgan. Ilova `FREE` gacha chizilmaydi (`__introBusy`), rasmlar 2,5 s da kelmasa ochilishsiz kiradi. Kadrni tekshirish: `__intro.forEach(a=>{a.pause();a.currentTime=900})`. Eski variantlar: harakatli `0c86447`, plitkali `d4e7dfc`.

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

## Eslatma
- "Narigi dasturdagi sotuv" YO'Q (foydalanuvchi olib tashlatgan).
- Oldingi qoldiq bo'lmasa, "Kechagi qoldiq" so'raladi va kecha sanasi bilan oddiy `qol` yozuvi bo'lib saqlanadi. Ovozda: "kechagi qoldiq 500".
- Asosiy: qoldiq yozilmagan yoki 0 bo'lsa xira qoplar uyumi va aniq yozuv (`pile`, `.no`). Davr tugamagan bo'lsa, oldingi davrning ham shuncha kuni bilan solishtiriladi.

## Sinash
Playwright bilan `fb.js` ni soxta (mock) qilib.
