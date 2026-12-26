# KAFEL KLEY sehi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas. Ko'rinadigan matnda "seh" yoziladi.

## Nima bu
- `../rodban/` ilovasining kafel kley sehi uchun alohida nusxasi (2026-12-26 dagi rodban-v14 dan). Hisob-kitob va bo'limlar bir xil: `../rodban/CLAUDE.md` ga qarang.
- Havola: https://galaxy255224-cmd.github.io/calidad/kley/
- Mahsulotlar (`DEFP`): ODDIY, EKONOM, USILENNIY, NALIVNOY POL, GRANIT KLEY. Har biri alohida hisoblanadi.

## Rodbandan farqi (ma'lumotlar aralashmasligi uchun)
- Seh kodi `KLY-XXXX-XXXX`; boshqa boshlanishli kod qabul qilinmaydi. Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- `localStorage` kalitlari `kley-*`, Firebase ilova nomi `'kley'` (`fb.js`), kesh `kley-v1` (`sw.js`, har chiqarishda oshiring).
- `sw.js` faqat `kley-` bilan boshlanadigan eski keshlarni o'chiradi: bitta domenda boshqa ilovalar ham bor.
- Asosiy rang ko'k `#0f3f66`, sariq `#ffd400`. Qop rasmi (`window.BAG`) va ikonkalar o'ziniki.

## Sinash
Playwright bilan `fb.js` ni soxta (mock) qilib.
