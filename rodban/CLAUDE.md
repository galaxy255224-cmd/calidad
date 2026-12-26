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
- `index.html` butun ilova; `fb.js` Firebase; `sw.js` oflayn kesh (har chiqarishda nomini oshiring, hozir `rodban-v20`).
- Bo'limlar: Asosiy (view kaliti hali `bugun`; tepada "Omborda hozir", 15 kunlik/oylik/yillik kartalar, pastda kunlik ko'rinish; bugun yozuv yo'q bo'lsa oxirgi kunga o'tish tugmasi), Ishchilar, Kiritish (+ ovoz/matndan, ruscha ovoz, ismlar Levenshtein bilan tuzatiladi), Tahlil, Tarix, Sozlama.
- Sinash: Playwright (`/opt/node22/lib/node_modules/playwright`) bilan `fb.js` ni soxta (mock) qilib.

## Keyin qo'shish mumkin
- Narigi sotuv dasturidan sonni avtomatik olish, Telegram xulosa, ishchi bo'yicha alohida narx.
