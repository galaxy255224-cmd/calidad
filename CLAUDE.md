# CALIDAD — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbek tilida, oddiy lotin yozuvida yozadi. Doim o'zbekcha, sodda va qisqa javob bering.
U 5 kg alebastr (gips) qoplari ishlab chiqaradi, brendi CALIDAD (sariq qop, to'q qizil lenta).

## Ilova
- Havola: https://galaxy255224-cmd.github.io/calidad/ (iPhone'da "Bosh ekranga qo'shish" orqali o'rnatilgan PWA).
- Repo: galaxy255224-cmd/calidad, `main` branch. Push qilinganda GitHub Actions (`.github/workflows/pages.yml`) o'zi joylaydi.
  - Deploy ba'zan "No artifacts named github-pages" xatosi bilan yiqiladi. Bu vaqtinchalik: `gh run rerun <id>` qilinsa o'tadi.
- Baza: Firebase loyihasi `calidad-858be` (Firestore + Anonymous auth). Sozlamalari `config.js` da.
  - Ma'lumotlar `shops/{SHOP}/reports`, `settings/main`, `private/owner {pin}`, `owners/{uid}` da saqlanadi.
  - Qoidalar `firestore.rules` da. Ularni o'zgartirilsa, foydalanuvchi yangi matnni Firebase konsoliga o'zi qo'yadi.
- Do'kon kodi va ega PIN'i foydalanuvchida bor. Ularni bu faylga yozmang: repo ochiq.

## Fayllar
- `index.html`: butun ilova (HTML + CSS + JS, bitta fayl).
- `fb.js`: Firebase ulanishi.
- `sw.js`: offlayn kesh. Har chiqarishda kesh nomini oshiring (hozir `calidad-v3`).
- `manifest.webmanifest`, ikonkalar, `splash.jpg` (3 soniyalik ochilish rasmi).

## Bo'limlar
- **Asosiy**: qoldiq, 15 kunlik/oylik/yillik ko'rsatkichlar. "Jami sotildi" kartasi = ro'yxatga olinib sotilgan + ro'yxatga olinmasdan sotilgan, oraliqlari bilan.
- **Yozish**: ishchining kunlik hisoboti (chiqardi, sotuvlar: xaridor/son/narx, qoldiq, izoh).
- **Ishchilar**: davomat. Hisobot yo'q kun = kelmagan. Ish haqi = qop × narx + kunlik haq.
- **Tahlil**: o'tgan davr bilan solishtirish.
- **Xaridor**: kim qachon qancha olgan.
- **Hisobot**: barcha yozuvlar. O'chirish yumshoq (`deleted:true`), Excel (CSV) eksport bor.
- **Ombor**: kutilgan qoldiq − sanalgan qoldiq = yozilmasdan chiqqan qoplar. Qaysi kun yoki oraliqda bo'lgani kunma-kun jadvalda, shubhali (hisobotsiz) kunlar qizil bilan ko'rsatiladi. Ega o'zi sanagan qoldiqni ham kiritadi (`check:true`).
- **Sozlama**: narx, ish haqi, ishchilar ro'yxati, ega rejimi (PIN).
- Ishchi hisobotni 2 kun ichida tahrirlay oladi, ega esa istalgan vaqtda.

## Muhim texnik qarorlar
- Oxirgi ma'lumotlar `localStorage` da keshlanadi, shuning uchun ilova darhol ochiladi.
- Internet bo'lmasa, hisobot navbatga (`calidad-pending-*`) qo'yiladi va keyin yuboriladi.
- Javob kelmasa, ilova bir marta o'zi qayta yuklanadi (iPhone'da birinchi ochilishda qotib qolish muammosi tufayli).
- Dizayn v2: qahramon karta, bento ko'rsatkichlar, suzuvchi pastki menyu. Ranglar: sariq `#ffd400`, to'q qizil `#7a1222`. Shrift: Montserrat.
- Tekshirish: Playwright bilan `fb.js` ni soxta (mock) qilib sinaladi. Haqiqiy sayt va gstatic bu muhitdan ochilmaydi.

## Keyin qo'shish so'ralgan (hali qilinmagan)
- Nasiya va qarzdorlar ro'yxati.
- Xarajatlar (gips, qop, svet, ijara) va sof foyda.
