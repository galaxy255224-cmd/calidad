# SATEN sehi — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbekcha (lotin), sodda va qisqa javob kutadi. Dasturchi emas. Ko'rinadigan matnda "seh" yoziladi.

## Nima bu
- `../kley/` ilovasining saten sehi uchun alohida nusxasi (2026-12-26). Hisob-kitob va bo'limlar bir xil: `../kley/CLAUDE.md` ga qarang.
- Havola: https://galaxy255224-cmd.github.io/calidad/saten/
- Mahsulotlar (`DEFP`): EKONOM, ODDIY, USILENNIY, NAVAL 40 KG. Har biri alohida hisoblanadi. "40 KG" faqat NAVAL nomining qismi.

## Kley'dan farqi (ma'lumotlar aralashmasligi uchun)
- Seh kodi `STN-XXXX-XXXX`; boshqa boshlanishli kod qabul qilinmaydi. Kod va PIN foydalanuvchida, bu yerga yozilmaydi.
- `localStorage` kalitlari `saten-*`, Firebase ilova nomi `'saten'` (`fb.js`), kesh `saten-v6` (`sw.js`, har chiqarishda oshiring).
- Asosiy rang zumrad `#0b4f45`, sariq `#ffd400`.
- `img/`: qop.webp (kley qopi rasmidan qayta ishlangan), shpatel2.webp (`../splash.jpg` dan kesilgan, soyasi bilan), devor2.webp, surtma.webp va saten.webp (kod bilan yasalgan). ElevenLabs krediti ishlatilmagan. Rasm almashsa `sw.js` keshini oshiring.
- Ochilish (~3,5 s): shpatel devorni besh surtishda tekislaydi → qop uriladi → yozuv sarlavhaga o'tadi. Tinch varianti (PR 2) rad etilgan, shu ko'rinish qolsin. Telefonda qotgani uchun yengillashtirilgan: **faqat transform/opacity**, har rasm tayyor `<img>` qatlam (surtma qatori `scaleX` bilan ochiladi, shpatel soyasi rasmga qo'shilgan), 3D sahnada qatlamlar `translateZ` bilan ajratilgan, Firebase ochilish boshlangach, `sw.js` esa tugagach yuklanadi. Yengil variant: `localStorage['saten-intro']='lite'` (notekis o'ynagan qurilmada o'zi yoqiladi). Kadrni tekshirish: `__intro.forEach(a=>{a.pause();a.currentTime=450})`. Eski rasm nomi bilan yangi rasm qo'ymang: rasmlar avval keshdan olinadi.
- Yangi tur qo'shilsa: `DEFP` va `ADDP` ga yozing, `PV` ni oshiring, ovoz uchun `PKW` ga qo'shing.

## Asosiy bo'limi ("Bugun" o'rniga, CALIDAD ilovasidagi Asosiy'ga o'xshatib)
- Ombor kartasi: "Omborda hozir" = har turning oxirgi sanalgan qoldig'i + undan keyin chiqarilgani (`stockOf`), "Bugun sotildi" va "Bugun chiqarildi", qoplar uyumi (`pile`, 5-4-3 qator, ko'pi 15 rasm). Joylashuv kley'dagi kartadek (foydalanuvchi so'ragan). Tur tugmalari butun sahifani shu turga o'tkazadi; bo'limga har kirganda "Hammasi" ga qaytadi.
- 15 kunlik / Oylik / Yillik (`per`, `bounds`, `shiftP`, `sumRange`). Davr tugamagan bo'lsa, o'tgan davrning ham shuncha kuni bilan solishtiriladi.
- Tushum = sotildi × `settings.sotP[tur]` (Sozlama, ixtiyoriy, hozirgi narx bilan).
- Pastda kunlik qism: eski "Bugun" dagi hamma narsa. Eski `#bugun` havolasi Asosiy'ni ochadi.

## Sinash
Playwright bilan `fb.js` ni soxta (mock) qilib.
