# SATEN sehi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas. Ko'rinadigan matnda "seh" yoziladi.

## Nima bu
- `../kley/` ilovasining saten sehi uchun alohida nusxasi (2026-12-26). Hisob-kitob va bo'limlar bir xil: `../kley/CLAUDE.md` ga qarang.
- Havola: https://galaxy255224-cmd.github.io/calidad/saten/
- Mahsulotlar (`DEFP`): EKONOM, ODDIY, USILENNIY, NAVAL 40 KG. Har biri alohida hisoblanadi. "40 KG" faqat NAVAL nomining qismi.

## Kley'dan farqi (ma'lumotlar aralashmasligi uchun)
- Seh kodi `STN-XXXX-XXXX`; boshqa boshlanishli kod qabul qilinmaydi. Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- `localStorage` kalitlari `saten-*`, Firebase ilova nomi `'saten'` (`fb.js`), kesh `saten-v3` (`sw.js`, har chiqarishda oshiring).
- Asosiy rang zumrad `#0b4f45`, sariq `#ffd400`.
- `img/`: qop.webp (kley qopi rasmidan qayta ishlangan), shpatel.webp (`../splash.jpg` dan kesilgan), devor.webp va saten.webp (kod bilan yasalgan, takrorlanadigan tekstura). ElevenLabs krediti ishlatilmagan. Rasm almashsa `sw.js` keshini oshiring.
- Ochilish (~3,5 s): shpatel g'adir-budur devorni besh surtishda tekislaydi → qop uriladi → yozuv sarlavhaga o'tadi. Tinch varianti (PR 2) sinab ko'rilgan, foydalanuvchi rad etib shu birinchisini qaytartirgan. Kadrni tekshirish: `__intro.forEach(a=>{a.pause();a.currentTime=450})`.
- Yangi tur qo'shilsa: `DEFP` va `ADDP` ga yozing, `PV` ni oshiring, ovoz uchun `PKW` ga qo'shing.

## Sinash
Playwright bilan `fb.js` ni soxta (mock) qilib.
