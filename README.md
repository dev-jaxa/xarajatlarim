<div align="center">

<img src="assets/readme-banner.svg" alt="Xarajatlarim — shaxsiy xarajat va kommunal to‘lovlarni kuzatish ilovasi" width="100%" />

# Xarajatlarim

**Shaxsiy xarajatlar va kommunal to‘lovlarni tartib bilan kuzatish uchun web-ilova.**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=111827)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![SQLite](https://img.shields.io/badge/SQLite-local-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlite.org/)

O‘zbekcha · Русский · English &nbsp; | &nbsp; Oq va qora tema

</div>

---

## ❯ `cat ~/xarajatlarim/about.json`

```json
{
  "name": "Xarajatlarim",
  "type": "local-first personal finance app",
  "frontend": "React + TypeScript + Vite",
  "api": "Express + TypeScript",
  "database": "SQLite",
  "pages": ["Overview", "Expenses", "Utility bills", "Settings"]
}
```

Xarajatlarni yozib boring, kategoriyalar bo‘yicha taqsimotni ko‘ring va kommunal to‘lovlar muddatini kuzating. [GitHub Pages demo](https://dev-jaxa.github.io/xarajatlarim/) alohida HTML sahifalar va brauzer `localStorage`idan foydalanadi. Shu sabab Pages demo ma’lumotlari faqat joriy brauzer va qurilmada saqlanadi. Lokal server rejimida esa ma’lumotlar SQLite’da saqlanadi.

## ✨ Imkoniyatlar

| Bo‘lim | Imkoniyatlar |
| --- | --- |
| **Bosh sahifa** | Jami xarajat va kommunal to‘lovlar ko‘rsatkichlari, kategoriyalar taqsimoti, so‘nggi yozuvlar |
| **Xarajatlar** | Yozuv qo‘shish, tahrirlash va o‘chirish; oy, kategoriya va izoh bo‘yicha izlash |
| **Kommunal to‘lovlar** | Elektr, gaz, suv, isitish, internet va boshqa to‘lovlarni kuzatish; holatini o‘zgartirish |
| **Profil** | Ism, profil rasmi yoki ichki ikonka shablonini tanlash |
| **Shaxsiylashtirish** | O‘zbek, rus va ingliz tillari; oq/qora tema; bo‘lim ikonkalari; bosh sahifa vidjetlari tartibi |
| **Saqlash** | GitHub Pages’da brauzer `localStorage`i; lokal serverda SQLite bazasi |

## ❯ `./run_local.sh`

### Kerak bo‘ladi

- Node.js 20 yoki undan yangi versiya
- npm

### Ishga tushirish

```bash
# Loyiha papkasida
npm install
npm run dev
```

Frontend `http://localhost:5173` manzilida, API esa `http://localhost:3001` manzilida ochiladi. Birinchi ishga tushganda baza `data/expenses.db` faylida avtomatik yaratiladi.

| Sahifa | Manzil |
| --- | --- |
| Bosh sahifa | [localhost:5173](http://localhost:5173/) |
| Xarajatlar | [localhost:5173/expenses.html](http://localhost:5173/expenses.html) |
| Kommunal to‘lovlar | [localhost:5173/utilities.html](http://localhost:5173/utilities.html) |
| Sozlamalar | [localhost:5173/settings.html](http://localhost:5173/settings.html) |

Production build:

```bash
npm run build
npm start
```

`main` branch’iga push qilinganda GitHub Actions loyiha uchun `/xarajatlarim/` manzil bazasi bilan statik build yaratib, GitHub Pages’ga joylaydi. GitHub repository sozlamalarida **Settings → Pages → Build and deployment → Source: GitHub Actions** tanlangan bo‘lishi kerak.

## 🧰 Texnologiyalar

- **Frontend:** React 19, TypeScript, Vite, Lucide icons
- **Backend:** Node.js, Express 5, TypeScript
- **Ma’lumotlar bazasi:** SQLite (`better-sqlite3`)
- **Sahifalar:** alohida `index.html`, `expenses.html`, `utilities.html` va `settings.html` kirish fayllari

## 🗂 Loyiha tuzilishi

```text
.
├── client/
│   └── src/
│       ├── pages/App.tsx      # Sahifalar va interfeys
│       ├── styles.css         # Oq/qora tema va responsive uslublar
│       ├── api.ts             # Frontend API so‘rovlari
│       └── types.ts           # Umumiy TypeScript turlari
├── server/
│   └── src/index.ts           # Express API va SQLite
├── data/                      # Lokal baza (Git’da saqlanmaydi)
├── PRD.md                     # Mahsulot talablari
├── SPEC.md                    # Texnik spetsifikatsiya
└── vite.config.ts
```

## 🔌 API

| Method | Endpoint | Vazifa |
| --- | --- | --- |
| `GET` / `POST` | `/api/expenses` | Xarajatlarni olish yoki qo‘shish |
| `PUT` / `DELETE` | `/api/expenses/:id` | Xarajatni o‘zgartirish yoki o‘chirish |
| `GET` | `/api/summary` | Davr bo‘yicha jamlanma va kategoriyalar hisoboti |
| `GET` / `POST` | `/api/utilities` | Kommunal to‘lovlarni olish yoki qo‘shish |
| `PUT` / `DELETE` | `/api/utilities/:id` | To‘lovni o‘zgartirish yoki o‘chirish |
| `GET` / `PUT` | `/api/settings` | Profil va ilova sozlamalari |

## 🔐 Xavfsizlik va ma’lumotlar

Bu loyiha lokal foydalanish uchun mo‘ljallangan. API va dev server faqat loopback interfeysida tinglaydi; CORS brauzer originlarini lokal ilova manzillari bilan cheklaydi. Yozuvlar va sozlamalar loyiha ichidagi SQLite bazasida saqlanadi; `data/*.db` Git’ga qo‘shilmaydi. Ilovada login, bulutli sinxronlash yoki bank orqali haqiqiy to‘lov funksiyasi yo‘q. Uni internetga ochiq server sifatida deploy qilish uchun mo‘ljallanmagan.

## 📚 Hujjatlar

- [PRD — mahsulot talablari](PRD.md)
- [SPEC — texnik spetsifikatsiya](SPEC.md)

---

Built by [Jahongir Mirzarahmatov](https://github.com/dev-jaxa) · [@dev-jaxa](https://github.com/dev-jaxa)
