# SPEC: Shaxsiy xarajatlar hisoblagichi

**PRD versiyasi:** 1.1  
**Tavsiya etilgan texnologiyalar:** React + TypeScript, Node.js + Express, SQLite

## 1. Tizim arxitekturasi

- **Frontend:** React va TypeScript; alohida HTML kirish fayllariga ega ko‘p sahifali interfeys.
- **Backend:** Node.js va Express REST API.
- **Ma’lumotlar bazasi:** SQLite; baza fayli lokal `data/` papkasida yaratiladi.
- Frontend API so‘rovlarini backendga yuboradi. Backend tekshiruvlardan so‘ng SQLite bilan ishlaydi.
- Asosiy sahifalar: `index.html`, `expenses.html`, `utilities.html`, `settings.html`. Har birini o‘z URL manzilida bevosita ochish va yangilash mumkin.
- Lokal ishlab chiqishda frontend va backend alohida portlarda ishga tushiriladi; ishlab chiqarish yig‘masida frontend backend tomonidan berilishi mumkin.

## 2. Sahifalar va interfeys

### Bosh sahifa (`/` yoki `/index.html`)

1. Sarlavha: “Xarajatlarim”.
2. Davr tanlash: oy tanlagich yoki sana oralig‘i.
3. Ko‘rsatkich kartalari: jami xarajat va yozuvlar soni.
4. Kategoriya bo‘yicha taqsimot ro‘yxati yoki sodda grafik.
5. “Xarajat qo‘shish” tugmasi va xarajatlar jadvali/ro‘yxati.
6. Kommunal to‘lovlarning kutilayotgan va to‘langan jamini ko‘rsatuvchi kartalar.
7. Bosh sahifada jami xarajat, kutilayotgan/to‘langan to‘lovlar, kategoriyalar va so‘nggi xarajatlar vidjetlari ko‘rsatiladi. Yo‘naltiruvchi amallar matnli, bir xil uslubdagi tugmalar bo‘ladi.

### Xarajatlar (`/expenses.html`)

- Xarajatlar jadvali, oy va kategoriya filtrlari, izlash va filtrni tozalash.
- Xarajat qo‘shish, tahrirlash va tasdiqdan keyin o‘chirish.

### Kommunal to‘lovlar (`/utilities.html`)

- Kommunal to‘lovlar jadvali: xizmat turi, muddat, izoh, summa, holat va amallar.
- Qo‘shish/tahrirlash formasida xizmat turi, summa, muddati, to‘lov holati va ixtiyoriy izoh.
- Holat tugmasi to‘langan/to‘lanmagan qiymatini o‘zgartiradi; natija SQLite’da saqlanadi.
- Bank yoki to‘lov tizimi orqali pul o‘tkazilmaydi.

### Sozlamalar (`/settings.html`)

- Ko‘rinadigan ism va interfeys tili (o‘zbek, rus, ingliz).
- Profil rasmi: ichki ikonka shablonlaridan tanlash, qurilmadan rasm yuklash, almashtirish yoki olib tashlash.
- Oq/yorug‘ va qora/qorong‘i tema.
- Har bir xarajat kategoriyasi va kommunal xizmat turi uchun sticker/emoji tanlash.
- Bosh sahifa vidjetlarining tartibini kursor bilan sudrab yoki yuqoriga/pastga tugmalari bilan o‘zgartirish va saqlash.

### Birinchi ochilish

- Profil sozlamasi tugallanmagan bo‘lsa, “Xush kelibsiz” oynasi ism va til so‘raydi.
- Saqlangandan keyin tanlangan tildagi bosh sahifa ochiladi; keyingi tashrifda forma qayta chiqmaydi.

### Xarajat qo‘shish/tahrirlash formasi

- Summa (raqam, majburiy, 0 dan katta).
- Kategoriya (ro‘yxatdan tanlash, majburiy).
- Sana (date input, majburiy; yangi yozuvda bugungi sana).
- Izoh (matn, ixtiyoriy, maksimal 300 belgi).
- Saqlash va bekor qilish tugmalari.
- Validatsiya xabarlari maydon yonida ko‘rsatiladi.

### Holatlar

- Yuklanmoqda: ma’lumot olinayotgani ko‘rsatiladi.
- Bo‘sh ro‘yxat: xarajat yo‘qligi va qo‘shish tugmasi ko‘rsatiladi.
- Xato: API yoki saqlash muammosi tushunarli xabar bilan chiqadi.
- O‘chirishdan oldin foydalanuvchidan tasdiq so‘raladi.

## 3. Ma’lumotlar modeli

### `expenses`

| Ustun | Turi | Qoidalar |
|---|---|---|
| `id` | INTEGER | Birlamchi kalit, avtomatik |
| `amount` | INTEGER | So‘mning butun qiymati, 0 dan katta |
| `category` | TEXT | Majburiy, ruxsat etilgan kategoriya |
| `expense_date` | TEXT | `YYYY-MM-DD`, majburiy |
| `note` | TEXT | Ixtiyoriy, 300 belgigacha |
| `created_at` | TEXT | ISO sana-vaqt, avtomatik |
| `updated_at` | TEXT | ISO sana-vaqt, avtomatik yangilanadi |

Summani butun so‘mda saqlash kasr aniqligi muammolarini kamaytiradi. Kategoriyalar: `Oziq-ovqat`, `Transport`, `Uy-joy`, `Sog‘liq`, `Ta’lim`, `Ko‘ngilochar`, `Boshqa`.

### `utility_payments`

Ustunlar: `id` (INTEGER PK), `service` (TEXT), `amount` (INTEGER > 0), `due_date` (`YYYY-MM-DD`), `paid` (INTEGER 0/1), `note` (TEXT, nullable, 300 belgigacha), `created_at`, `updated_at`.

Xizmat turlari: `Elektr`, `Gaz`, `Suv`, `Isitish`, `Internet`, `Boshqa`.

### `app_settings`

Bitta lokal profil uchun qator: `display_name`, `language` (`uz`/`ru`/`en`), `theme` (`light`/`dark`), `stickers` (JSON obyekt), `dashboard_order` (ruxsat etilgan besh vidjet ID’sining takrorlanmagan tartibi), `avatar` (ichki `preset:*` identifikatori yoki siqilgan rasm ma’lumoti), `onboarding_complete` (0/1).

## 4. REST API

Barcha javoblar JSON formatida. Xatolar `{ "error": { "code": "...", "message": "..." } }` shaklida qaytariladi.

### `GET /api/expenses`

Query parametrlari ixtiyoriy: `from=YYYY-MM-DD`, `to=YYYY-MM-DD`, `category=Transport`. Natija `expense_date DESC, id DESC` bo‘yicha tartiblanadi.

Javob: `{ "data": [{ "id": 1, "amount": 25000, "category": "Oziq-ovqat", "expenseDate": "2026-12-19", "note": null }] }`.

### `POST /api/expenses`

So‘rov: `{ "amount": 25000, "category": "Oziq-ovqat", "expenseDate": "2026-12-19", "note": "Tushlik" }`.

Yaroqli bo‘lsa `201` va yaratilgan yozuv qaytadi. Noto‘g‘ri maydon uchun `400`.

### `PUT /api/expenses/:id`

Yaratishdagi maydonlar bilan yozuvni yangilaydi. Mavjud bo‘lmasa `404`, noto‘g‘ri so‘rov bo‘lsa `400`.

### `DELETE /api/expenses/:id`

Yozuvni o‘chiradi. Muvaffaqiyatda `204`, mavjud bo‘lmasa `404`.

### `GET /api/summary`

Query parametrlari: `from`, `to`. Javob: `{ "total": 125000, "count": 5, "byCategory": [{ "category": "Oziq-ovqat", "total": 70000, "count": 3 }] }`.

### Kommunal to‘lovlar

- `GET /api/utilities` — barcha kommunal yozuvlarni qaytaradi.
- `POST /api/utilities` — `{ "service": "Elektr", "amount": 92000, "dueDate": "2026-12-25", "paid": false, "note": null }` qiymatlari bilan yozuv yaratadi.
- `PUT /api/utilities/:id` — yozuv maydonlarini, jumladan to‘lov holatini yangilaydi.
- `DELETE /api/utilities/:id` — yozuvni o‘chiradi.

### Sozlamalar

- `GET /api/settings` — ism, til, tema, stickerlar, vidjet tartibi va onboarding holatini qaytaradi.
- `PUT /api/settings` — sozlamalarni serverda tekshiradi va SQLite’da saqlaydi; vidjet tartibida besh ID bir martadan qatnashadi.

## 5. Backend xatti-harakati

- Dastur ishga tushganda jadval mavjud bo‘lmasa migratsiya/yaratish skripti uni yaratadi.
- Kiruvchi qiymatlar server tomonida tekshiriladi; frontend tekshiruvi server tekshiruvini almashtirmaydi.
- SQL so‘rovlari parametrli ishlatiladi.
- Filtrlar berilmaganida barcha yozuvlar olinadi; hisobot davri berilmasa joriy oy ishlatiladi.
- API `Content-Type: application/json` bilan ishlaydi.
- Utility to‘lovlari va sozlamalar ham SQLite’da saqlanadi.
- Sozlamalarda ism 50 belgigacha; til, tema va sticker qiymatlari serverda tekshiriladi.

## 6. Frontend xatti-harakati

- Sahifa ochilganda xarajatlar va joriy oy hisoboti olinadi.
- Qo‘shish/tahrirlash muvaffaqiyatli bo‘lgach forma yopilib, ro‘yxat va ko‘rsatkichlar yangilanadi.
- Filtr o‘zgarsa ro‘yxat va jami ko‘rsatkichlar yangi davrga moslanadi.
- Pul miqdori `uz-UZ` formatida va `so‘m` bilan ko‘rsatiladi.
- Sana foydalanuvchiga mahalliy formatda ko‘rsatiladi, APIga `YYYY-MM-DD` yuboriladi.
- Tanlangan til navigatsiya, sarlavha, forma, filtr va sahifa holati matnlariga qo‘llanadi.
- Tema va sticker tanlovlari tegishli barcha sahifalarda aks etadi.
- Ko‘rinadigan barcha tugma, havola, tanlov va formalar ishlaydigan amallarga ega bo‘ladi.

## 7. Papkalar tuzilmasi

```text
expense-tracker/
  client/                 # React + TypeScript frontend
    src/
      components/
      pages/
      api/
      types/
  index.html              # Bosh sahifa entry
  expenses.html           # Xarajatlar entry
  utilities.html          # Kommunal to‘lovlar entry
  settings.html           # Sozlamalar entry
  server/                 # Express backend
    src/
      routes/
      services/
      db/
      validation/
  data/                    # Lokal SQLite fayli (gitga kiritilmaydi)
  README.md
```

## 8. Xatolar va xavfsizlik

- Summa manfiy, nol, son bo‘lmagan yoki belgilangan xavfsiz chegaradan katta bo‘lsa so‘rov rad qilinadi.
- Sana haqiqiy kalendar sanasi bo‘lishi tekshiriladi.
- Kategoriya faqat ruxsat etilgan ro‘yxatdan qabul qilinadi.
- Izoh matni uzunligi cheklanadi va HTML sifatida bajarilmaydi.
- Bitta foydalanuvchilik lokal ilova bo‘lgani uchun autentifikatsiya birinchi versiyaga kirmaydi.

## 9. Ishga tushirish va topshirish

README quyidagilarni tushuntirishi kerak: kerakli Node.js versiyasi, paketlarni o‘rnatish, bazani yaratish, frontend/backendni ishga tushirish, brauzer manzili va asosiy imkoniyatlar. `data/*.db`, `node_modules` va maxfiy `.env` fayllari loyiha arxiviga kiritilmasin. Loyiha boshida demo yozuvlar ixtiyoriy seed skript orqali qo‘shilishi mumkin.

## 10. Qabul sinovlari

1. Yaroqli summa, sana va kategoriya bilan yozuv yaratish muvaffaqiyatli.
2. Bo‘sh yoki nol summa kiritilganda yozuv saqlanmaydi va xato ko‘rsatiladi.
3. Yozuvni tahrirlash yangi qiymatlarni saqlaydi.
4. O‘chirish tasdiqlangach yozuv ro‘yxatdan yo‘qoladi.
5. Sana va kategoriya filtrlari faqat mos yozuvlarni qaytaradi.
6. Hisobot jami va kategoriya summalari filtrlangan yozuvlar bilan mos keladi.
7. Server qayta ishga tushirilganda SQLite dagi yozuvlar saqlanib qoladi.
8. Ilk kirishda ism va til so‘raladi; tanlov saqlanib, keyin tahrirlanishi mumkin.
9. Kommunal yozuv qo‘shish/tahrirlash/o‘chirish va holat almashtirish saqlanadi.
10. Tema va sticker tanlovlari saqlanib, sahifalarda aks etadi.
11. To‘rtta HTML sahifaning har biri mustaqil URL orqali ochiladi.
