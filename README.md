# CALIDAD Hisobot

Alebastr (5 kg qop) ishlab chiqarish, savdo, ishchilar davomati va ombor nazorati uchun telefon ilovasi.

- `index.html` — ilovaning o'zi
- `fb.js`, `config.js` — Firebase ma'lumotlar bazasiga ulanish
- `firestore.rules` — bazaning xavfsizlik qoidalari (Firebase konsolidagi Firestore → Rules ga qo'yiladi)
- `sw.js`, `manifest.webmanifest`, `icon-*.png` — telefonga o'rnatiladigan ilova (internetsiz ham ochiladi)

## Yunar Bazar hisobi (`dokon/`)

Oziq-ovqat do'koni uchun alohida ilova: kunlik savdo (naqd, karta, o'tkazma), nakladnoylar (ta'minotchi, tovar, soni, narxi), boshqa xarajatlar va tahlil (kun, hafta, 15 kun, oy, yil bo'yicha o'tgan safar bilan solishtirish, "Batafsil" tushuntirish).

- Manzil: GitHub Pages'dagi sayt manzili + `/dokon/`
- O'sha Firebase bazasidan foydalanadi, lekin alohida do'kon kodi bilan (`DOK-…`), CALIDAD ma'lumotlari bilan aralashmaydi
- Birinchi marta: "Men do'kon egasiman: yangi do'kon ochish" → PIN o'ylab topiladi → chiqqan kodni ishchilarga bering
