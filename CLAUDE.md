# CALIDAD — loyiha xulosasi (Claude uchun)

Foydalanuvchi o'zbek tilida, oddiy lotin yozuvida yozadi. Doim o'zbekcha, sodda va qisqa javob bering.
U 5 kg alebastr (gips) qoplari ishlab chiqaradi, brendi CALIDAD (sariq qop, to'q qizil lenta).

## Ilova
- Havola: https://galaxy255224-cmd.github.io/calidad/ (iPhone'da "Bosh ekranga qo'shish" orqali o'rnatilgan PWA).
- Repo: galaxy255224-cmd/calidad, `main` branch. Push qilinganda GitHub Actions (`.github/workflows/pages.yml`) o'zi joylaydi.
  - Deploy ba'zan "No artifacts named github-pages" xatosi bilan yiqiladi. Bu vaqtinchalik. Qayta ishga tushirish (rerun) "Multiple artifacts" xatosini beradi: o'rniga workflow_dispatch bilan yangi run boshlang.
- Baza: Firebase loyihasi `calidad-858be` (Firestore + Anonymous auth). Sozlamalari `config.js` da.
  - Ma'lumotlar `shops/{SHOP}/reports`, `settings/main`, `private/owner {pin}`, `owners/{uid}` da saqlanadi.
  - Qoidalar `firestore.rules` da. Ularni o'zgartirilsa, foydalanuvchi yangi matnni Firebase konsoliga o'zi qo'yadi.
- Do'kon kodi va ega PIN'i foydalanuvchida bor. Ularni bu faylga yozmang: repo ochiq.

## Fayllar
- `index.html`: butun ilova (HTML + CSS + JS, bitta fayl).
- `fb.js`: Firebase ulanishi.
- `sw.js`: offlayn kesh. Har chiqarishda kesh nomini oshiring (hozir `calidad-v14`).
- `tools/telegram.mjs` + `.github/workflows/telegram.yml`: har kuni 21:07 (Toshkent) Telegram'ga xulosa. Secrets: TG_TOKEN, TG_CHAT, CALIDAD_SHOP. TG_CHAT bo'lmasa, bot chat ID ni Telegram'ga yuboradi. Sinash: `DRY_RUN=1 CALIDAD_SHOP=... node tools/telegram.mjs`.
- `manifest.webmanifest`, ikonkalar, `splash.jpg` (3 soniyalik ochilish rasmi).

## Bo'limlar
- **Asosiy**: qoldiq, 15 kunlik/oylik/yillik ko'rsatkichlar. "Jami sotildi" kartasi = ro'yxatga olinib sotilgan + ro'yxatga olinmasdan sotilgan, oraliqlari bilan.
- **Yozish**: ishchining kunlik hisoboti (chiqardi, sotuvlar: xaridor/son/narx, qoldiq, izoh).
- **Ishchilar**: davomat. Hisobot yo'q kun = kelmagan. Ish haqi = qop × narx + kunlik haq.
- **Tahlil**: o'tgan davr bilan solishtirish.
- **Xaridor**: kim qachon qancha olgan.
- **Hisobot**: barcha yozuvlar. O'chirish yumshoq (`deleted:true`), Excel (CSV) eksport bor.
- **Ombor**: kutilgan qoldiq − sanalgan qoldiq = yozilmasdan chiqqan qoplar. Qaysi kun yoki oraliqda bo'lgani kunma-kun jadvalda, shubhali (hisobotsiz) kunlar qizil bilan ko'rsatiladi. Ega o'zi sanagan qoldiqni ham kiritadi (`check:true`).
- **Sozlama**: narx, ish haqi, ishchilar ro'yxati (faqat ega).
- Ishchi hisobotni 2 kun ichida tahrirlay oladi, ega esa istalgan vaqtda.

## Muhim texnik qarorlar
- Oxirgi ma'lumotlar `localStorage` da keshlanadi, shuning uchun ilova darhol ochiladi.
- Internet bo'lmasa, hisobot navbatga (`calidad-pending-*`) qo'yiladi va keyin yuboriladi.
- Javob kelmasa, ilova bir marta o'zi qayta yuklanadi (iPhone'da birinchi ochilishda qotib qolish muammosi tufayli).
- Dizayn v2: qahramon karta, bento ko'rsatkichlar, suzuvchi pastki menyu. Ranglar: sariq `#ffd400`, to'q qizil `#7a1222`. Shrift: Montserrat.
- Tekshirish: Playwright bilan `fb.js` ni soxta (mock) qilib sinaladi. Haqiqiy sayt va gstatic bu muhitdan ochilmaydi.

## Qo'shilgan (v3)
- Yozish → "Tez to'ldirish": SMS matni yoki ovozdan (`parseMsg`) formani to'ldiradi, ism xatolarini Levenshtein bilan tuzatadi.
- Gips nazorati (Ombor): `gips` (tonna) va `gipsEnd` yozuvlari (`check:true`, `live()` dan chiqarilgan). `settings.rate` = 1 t dan qop (200).
- Oylik reja (`settings.plan`) Asosiy'da; "Uzoq kelmagan mijozlar" Xaridorlar'da.
- Animatsiyalar: View Transitions (bo'lim o'tishi), scroll-driven (`animation-timeline:view()`), konfetti, raqam sanash.

## Keyin qo'shish so'ralgan (hali qilinmagan)
- Nasiya va qarzdorlar ro'yxati.
- Xarajatlar (gips, qop, svet, ijara) va sof foyda.

## Rodban sexi ilovasi
- `rodban/` papkada alohida ilova: https://galaxy255224-cmd.github.io/calidad/rodban/ . Tafsilot `rodban/CLAUDE.md` da.

## Kafel kley sehi ilovasi
- `kley/` papkada alohida ilova (rodban nusxasi): https://galaxy255224-cmd.github.io/calidad/kley/ . Tafsilot `kley/CLAUDE.md` da.

## Saten sehi ilovasi
- `saten/` papkada alohida ilova (kley nusxasi): https://galaxy255224-cmd.github.io/calidad/saten/ . Tafsilot `saten/CLAUDE.md` da.

## Sehlar: to'rtala ilova bitta dasturda
- `sehlar/`: tanlash oynasi, https://galaxy255224-cmd.github.io/calidad/sehlar/ . Alohida ilova bo'lib o'rnatiladi (manifest `scope` = `../`, shuning uchun sehlar ham shu ilova ichida ochiladi). Ilovalar manzili, seh kodlari va yozuvlar o'zgarmagan.
- Tanlash oynasi `localStorage['sehlar']='1'` qo'yadi. Shu belgi bor joyda ilovalar tepasida sariq "Sehlar" tugmasi (`.sehb`) chiqadi. Ilovani alohida o'rnatgan ishchilarda belgi yo'q, tugma ham yo'q.
- Belgi bor bo'lsa ochilish har sehda dastur ochilganda bir marta o'ynaydi (`sessionStorage['sehlar-<id>']`, `__seen`).
- **Kirish faqat `sehlar/` da** (foydalanuvchi so'ragan): bitta login va parol (ekranda "Login", kodda `kod`). To'rtala ilovada seh kodi, PIN va "yangi seh ochish" oynalari YO'Q, qaytarmang. Kodsiz qurilmada ilovalar "Sehlar dasturiga o'tish" tugmasini ko'rsatadi; oldin ulangan qurilmalar ishlayveradi.
- `sehlar/kir.js`: seh kodlari va PIN'lar shifrlangan holda `shops/VLT-<hash>/settings/main` da. Manzil va kalit kod+paroldan (PBKDF2). Qoidalar o'zgarmagan. Ega huquqi har ilovaning Firebase nomi (`APPN`, fb.js bilan bir xil bo'lsin) uchun PIN bilan o'zi olinadi. Ishchilar uchun alohida kod/parol (PIN'siz) Sehlar sozlamasida. Parol almashsa eski yozuv `{gone:true}` bo'ladi va eski qurilmalar chiqariladi.
- `tools/login-ornat.mjs`: login va parolni foydalanuvchi o'rniga bazaga o'rnatadi. Ma'lumot repodan TASHQARIDAGI JSON fayldan olinadi, ishlatgach o'chiring. Repoga yozmang.
- iPhone'da har o'rnatilgan ilovaning xotirasi alohida.
- Kirishni sinash: Firebase emulator (auth+firestore, `firestore.rules` bilan), gstatic SDK'ni npm `firebase@10.12.2` dan berib. Emulatorda bitta host'ga 6 ulanish chegarasi bor: ilovalarga har xil host bering.
- Ochilish (~2,2 s, foydalanuvchi so'ragan): qoplar o'rtaga saflanadi → CALIDAD yozuvi → har qop o'z kartasiga uchadi. Faqat dastur yangi ochilganda (`sessionStorage['sehlar-kirdi']`), sehdan qaytganda o'ynamaydi. Sehga bosilganda karta ekranga yoyiladi (0,4 s, rangi `data-bg` = seh ochilishi rangi). Faqat transform/opacity. Kadr: `__intro.forEach(a=>{a.pause();a.currentTime=900})`.
- `sehlar/` o'zgarsa `sehlar/sw.js` keshini oshiring. Har `sw.js` faqat o'z keshlarini o'chirsin.

## Skillar qoidasi (egasining doimiy ko'rsatmasi)
Har bir buyruqda, aytilmasa ham, ishga mos skillni o'zing tanlab ishlat:
- Video yasash: OpenMontage — https://github.com/OpenMontageInc/OpenMontage
- Harakatli grafika va Reels: HyperFrames — https://github.com/heygen-com/hyperframes ; Remotion — https://github.com/remotion-dev/skills ; LottieFiles — https://github.com/LottieFiles/motion-design-skill
- Sayt animatsiyasi: GSAP — https://github.com/greensock/gsap-skills ; Emil Kowalski — https://github.com/emilkowalski/skills
- Videoni ko'rib tushunish: claude-video-vision — https://github.com/jordanrendric/claude-video-vision
- Sayt va ilova dizayni: impeccable — https://github.com/pbakaus/impeccable
- Kod yozish va tekshirish: ECC — https://github.com/affaan-m/ECC
- Eski ishlarni eslash: claude-mem — https://github.com/thedotmack/claude-mem

Qoidalar:
1. Avval qaysi skill borligini tekshir, borini qayta o'rnatma.
2. Kerakli skill yo'q bo'lsa, faqat o'shani yuqoridagi rasmiy manzildan o'rnat. Hammasini birdan o'rnatma.
3. Pullik xizmat yoki kalit kerak bo'lsa, avval egasidan so'ra.
4. Egasining noutbuki ishxonaning asosiy ombor kompyuteri: undagi boshqa dastur, fayl va sozlamalarga tegma.
5. Javob oxirida qaysi skill ishlatilganini bir qatorda ayt.
