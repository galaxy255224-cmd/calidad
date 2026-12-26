# RODBAN sexi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas.

## Maqsad
Rodban (5 kg qop) sexi hisoboti. Har kuni: kim nechta chiqardi, kun oxiridagi qoldiq, narigi (sotuv) dasturda yozilgan sotuv soni.
Ilova hisoblaydi: **sotildi = oldingi qoldiq + chiqdi − hozirgi qoldiq**. Narigi dasturdagi son bilan farq = aldov shubhasi (qizil).
Ishchilar: kim nechta chiqardi va pul (dona × `settings.narx`), jonli.

## Ilova
- Havola: https://galaxy255224-cmd.github.io/calidad/rodban/ (CALIDAD repo ichidagi `rodban/` papka, o'sha GitHub Actions bilan joylanadi).
- Baza: CALIDAD bilan bir xil Firebase (`calidad-858be`) va bir xil qoidalar (`../firestore.rules`). Sex kodi `RDB-XXXX-XXXX`, ma'lumotlar `shops/{KOD}/...` da.
- Yangi sex ilovaning o'zida ochiladi ("Yangi sex ochish" + ega PIN). Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- Yozuvlar `reports`: `{t:'chiq'|'qol'|'yoz', date, qty, name?, at, ts, by}`. `qol` va `yoz` kun ichida oxirgisi olinadi. O'chirish: `deleted:true`.
- Qoldiq kiritilmagan kunlar keyingi qoldiq kunigacha birga hisoblanadi.
- `settings/main`: `{narx, workers[]}` (faqat ega).

## Fayllar
- `index.html` butun ilova; `fb.js` Firebase; `sw.js` oflayn kesh (har chiqarishda nomini oshiring, hozir `rodban-v26`).
- Sinash: Playwright (`/opt/node22/lib/node_modules/playwright`) bilan `fb.js` ni soxta (mock) qilib.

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

## Keyin qo'shish mumkin
- Narigi sotuv dasturidan sonni avtomatik olish, Telegram xulosa, ishchi bo'yicha alohida narx.
