# PRD: Shaxsiy xarajatlar hisoblagichi

**Versiya:** 1.1  
**Holat:** Kengaytirilgan talablar  
**Loyiha turi:** O‘quv maqsadidagi full-stack veb-ilova

## 1. Mahsulot haqida

Shaxsiy xarajatlar hisoblagichi foydalanuvchiga kundalik xarajatlarini qayd etish, ularni kategoriyalarga ajratish, kommunal to‘lovlarni kuzatish va ma’lum davr bo‘yicha sarfni ko‘rish imkonini beradi. Ilova lokal kompyuterda ishlaydi va ma’lumotlarni SQLite bazasida saqlaydi. Foydalanuvchi ism, interfeys tili, ko‘rinish temasi va bo‘lim ikonka/stickerlarini sozlay oladi.

## 2. Muammo va maqsad

Xarajatlarni qog‘ozda yoki turli joylarda yozib borish ularni unutishga va oy yakunida qancha pul sarflanganini aniqlashni qiyinlashtiradi. Mahsulot xarajatlarni bir joyda saqlash va sodda ko‘rinishda tahlil qilishni ta’minlaydi.

### Maqsadlar

- Xarajatlarni tez qo‘shish, ko‘rish, tahrirlash va o‘chirish.
- Sana va kategoriya bo‘yicha xarajatlarni ko‘rsatish.
- Joriy oy sarfi va kategoriyalar kesimidagi jami summani chiqarish.
- Barcha yozuvlarni lokal SQLite bazasida saqlash.
- Kommunal to‘lovlarni yozib borish va to‘langan/to‘lanmagan holatini kuzatish.
- Birinchi ochilishda foydalanuvchini kutib olish va interfeys tilini tanlatish.
- Profil, tema va bo‘lim stickerlarini foydalanuvchi xohishiga mos sozlash.

### Muvaffaqiyat mezonlari

- Foydalanuvchi yangi xarajatni qisqa forma orqali saqlay oladi.
- Sahifa yangilanganda ma’lumotlar saqlanib qoladi.
- Ro‘yxatdagi xarajatni tahrirlash va o‘chirish mumkin.
- Jami summa tanlangan davrdagi yozuvlar yig‘indisiga mos keladi.
- Tanlangan ism va til sahifalar yangilanganda ham saqlanadi; foydalanuvchi ularni Sozlamalardan o‘zgartira oladi.
- Profil uchun ichki ikonka shablonlaridan birini tanlash yoki qurilmadan rasm yuklash mumkin; tanlangan rasm/ikonka profil bilan saqlanadi va istalgan payt almashtiriladi yoki olib tashlanadi.
- Mavjud barcha tugmalar va boshqaruv elementlari belgilangan amalni bajaradi yoki foydalanuvchiga nima uchun bajarilmaganini tushuntiradi.
- Har bir alohida sahifa mustaqil HTML kirish fayliga ega bo‘ladi va to‘g‘ridan-to‘g‘ri ochilganda ham ishlaydi.

## 3. Foydalanuvchilar

Asosiy foydalanuvchi — o‘z shaxsiy xarajatlarini tartibga solmoqchi bo‘lgan kishi. Birinchi versiya bitta lokal foydalanuvchi va bitta qurilma uchun mo‘ljallangan; server hisobi va sinxronlash talab qilinmaydi. Ism bilan profil yuritish shaxsiylashtirish uchun bo‘lib, login yoki internetga uzatishni talab qilmaydi.

## 4. Asosiy foydalanish holatlari

1. Ilk bor kirganda foydalanuvchini “Xush kelibsiz” sahifasi kutib oladi; foydalanuvchi ko‘rinadigan ismini va interfeys tilini tanlaydi.
2. Bosh sahifada foydalanuvchi joriy oy sarfi va to‘lovlarining qisqa holatini ko‘radi.
3. Yangi xarajat uchun summa, kategoriya, sana va izoh kiritib saqlaydi.
4. Sana oralig‘i yoki kategoriya bo‘yicha xarajatlar ro‘yxatini filtrlaydi.
5. Kommunal to‘lovni qo‘shadi, tahrirlaydi, o‘chiradi va to‘langan deb belgilaydi.
6. Sozlamalardan ismini, tilini, qora/oq temasini va bo‘limlar stickerlarini o‘zgartiradi.
7. Sozlamalarda bosh sahifa vidjetlarini kursor bilan sudrab yoki yuqoriga/pastga tugmalari bilan joylaydi; tanlangan tartib saqlanadi.

## 5. Funksional talablar

### Xarajatlar

- Yozuv maydonlari: summa, kategoriya, sana, ixtiyoriy izoh.
- Summa musbat son bo‘lishi shart; sana va kategoriya kiritilishi shart.
- Yozuv yaratish, ro‘yxatlash, tahrirlash va o‘chirish amallari mavjud bo‘ladi.
- Ro‘yxat sanasi bo‘yicha kamayish tartibida saralanadi.
- Filtrlar: oy yoki sana oralig‘i, kategoriya.
- Har bir yozuv uchun summa, kategoriya, sana va izoh ko‘rsatiladi.

### Hisobot

- Tanlangan davr bo‘yicha jami xarajat ko‘rsatiladi.
- Kategoriyalar bo‘yicha jami summa va ulush ko‘rsatiladi.
- Dastlabki ko‘rinish joriy oyni tanlaydi.

### Kategoriyalar

Dastlabki kategoriyalar: Oziq-ovqat, Transport, Uy-joy, Sog‘liq, Ta’lim, Ko‘ngilochar va Boshqa. Birinchi versiyada kategoriyalar ro‘yxati ilovada belgilanadi.

### Kommunal to‘lovlar

- Kommunal to‘lovlar uchun alohida sahifa bo‘ladi.
- Yozuv maydonlari: xizmat turi, summa, to‘lov muddati, to‘lov holati va ixtiyoriy izoh. Xizmat turlariga elektr, gaz, suv, isitish va internet kabi boshlang‘ich tanlovlar kiradi.
- To‘lovni qo‘shish, ko‘rish, tahrirlash, o‘chirish va “to‘landi/to‘lanmadi” holatini almashtirish mumkin.
- Ro‘yxatda muddati yaqinlashgan va muddati o‘tgan to‘lovlar aniq ajratib ko‘rsatiladi.
- Birinchi versiyada bank yoki to‘lov tizimi orqali haqiqiy pul o‘tkazish talab qilinmaydi; ilova to‘lov holatini qayd qiladi.

### Profil, til va tanishtiruv

- Ilovaning birinchi ochilishida qisqa kutib olish/tanishtiruv oynasi chiqadi.
- Foydalanuvchi o‘ziga ko‘rinadigan ismni kiritadi va interfeys tilini tanlaydi. Dastlabki til tanlovlari: o‘zbek, rus va ingliz.
- Tanlangan ism ilova ichidagi salomlashuvda ishlatiladi. Masalan: “Xush kelibsiz, [ism]!”
- Tanlovlar lokal saqlanadi va keyingi ishga tushirishlarda qayta so‘ralmaydi. Ism va tilni Sozlamalardan keyinroq o‘zgartirish mumkin.
- Profil bitta qurilmadagi ko‘rinish nomi bo‘lib, autentifikatsiya yoki ko‘p foydalanuvchili ruxsatlarni anglatmaydi.

### Sozlamalar, tema va stickerlar

- Sozlamalar sahifasida profil ismi, interfeys tili, tema va bo‘limlarning sticker/ikonkalari sozlanadi.
- Oq (yorug‘) va qora (qorong‘i) tema mavjud; tanlov ilova qayta ochilganda saqlanadi.
- Xarajat kategoriyalari va kommunal xizmat turlarida boshlang‘ich mos sticker/ikonka ko‘rsatiladi.
- Foydalanuvchi Sozlamalarda har bir bo‘lim yoki kategoriya uchun mavjud sticker/ikonkalardan boshqa birini tanlay oladi. Tanlov faqat o‘sha bo‘limga tegishli bo‘ladi va lokal saqlanadi.
- Stickerlar dekorativ belgi bo‘lib, vazifa nomi va matnli yorlig‘i bilan birga ko‘rsatiladi; ma’no faqat rang yoki rasmga bog‘lanib qolmaydi.

### Sahifalar va boshqaruv elementlari

- Har bir sahifa alohida HTML kirish fayliga ega bo‘ladi. Minimal sahifalar: Bosh sahifa, Xarajatlar, Kommunal to‘lovlar va Sozlamalar.
- Sahifalar o‘zaro navigatsiya orqali ochiladi; URL orqali to‘g‘ridan-to‘g‘ri ochish va sahifani yangilash ishlashi kerak.
- Har bir ko‘rinadigan tugma, havola, filtr, menyu va forma elementi o‘z vazifasini bajaradi. Ishlamaydigan placeholder tugma bo‘lmasin.
- Saqlash, bekor qilish, tahrirlash, o‘chirish, filtrni tozalash, til/tema/sticker tanlash va sahifalar o‘rtasida yurish kabi amallar ishlaydi.
- Xatolik yoki bajarilayotgan amal bo‘lsa, tegishli tushunarli xabar va holat ko‘rsatiladi; saqlash vaqtida takroriy yuborish oldi olinadi.

## 6. Ishlash talablari va cheklovlar

- Ilova lokal kompyuterda brauzer orqali ochiladi.
- Ma’lumotlar tarmoqsiz ham lokal bazada saqlanadi.
- Summalar foydalanuvchiga so‘m (UZS) ko‘rinishida ko‘rsatiladi.
- Profil, ilova tili, tema, sticker tanlovlari, xarajatlar va kommunal yozuvlar lokal qurilmada saqlanadi.
- Tanlangan interfeys tili barcha navigatsiya, tugma, forma, xato va bo‘sh holat matnlariga qo‘llanadi.
- Birinchi versiyada login, ko‘p foydalanuvchili ruxsatlar, bulutli zaxira nusxa, bank integratsiyasi va valyuta konvertatsiyasi yo‘q.
- Interfeys telefon va kompyuter ekranlarida qulay ishlashi kerak.

## 7. Mahsulot doirasi

### Birinchi versiyaga kiradi

- Xarajatlar CRUD amallari.
- Oy/sana va kategoriya filtrlari.
- Jami va kategoriya bo‘yicha hisobot.
- Alohida HTML sahifali bosh sahifa, xarajatlar, kommunal to‘lovlar va sozlamalar.
- Birinchi kirishdagi ism/til tanlovi va sozlamalarda profil/tilni tahrirlash.
- Kommunal to‘lovlarni qayd qilish va holatini kuzatish.
- Qora/oq tema hamda foydalanuvchi o‘zgartira oladigan bo‘lim stickerlari.
- Barcha interfeys boshqaruv elementlari uchun ishlaydigan amallar.
- Lokal SQLite saqlash.
- O‘rnatish va ishga tushirish bo‘yicha README.

### Keyingi versiyalarga qoldiriladi

- Daromadlarni hisobga olish va budjet limitlari.
- CSV eksporti.
- Grafiklar va takrorlanuvchi xarajatlar.
- Bir nechta foydalanuvchi yoki qurilmalararo sinxronlash.

## 8. Qabul qilish shartlari

- Yaroqli xarajat saqlangach ro‘yxatda ko‘rinadi.
- Noto‘g‘ri yoki bo‘sh summa uchun tushunarli xato chiqadi.
- Tahrirlash va o‘chirish natijasi ro‘yxatda aks etadi.
- Davr filtri jami hisobiga ham qo‘llanadi.
- Ilova qayta ishga tushirilganda yozuvlar bazadan qayta yuklanadi.
- Ilk ochilishda kutib olish oynasi chiqadi; ism va til tanlangach, tanlangan tildagi bosh sahifa ochiladi.
- Keyingi ochilishlarda tanlangan ism, til, tema va stickerlar saqlanadi; Sozlamalardan o‘zgartirish mumkin.
- Har bir asosiy sahifa alohida HTML fayli orqali ochiladi; to‘g‘ridan-to‘g‘ri URL va refresh ishlaydi.
- Kommunal to‘lov qo‘shish, tahrirlash, o‘chirish va to‘langan holatiga o‘tkazish ro‘yxatda aks etadi.
- Oq va qora tema barcha asosiy sahifalarda qo‘llanadi.
- Kategoriya yoki kommunal bo‘limining stikeri Sozlamalarda almashtirilgach, tegishli joylarda yangi sticker ko‘rinadi.
- Ko‘rinadigan barcha tugmalar belgilangan amalni bajaradi; hech biri ishlamaydigan bezak tugmasi bo‘lib qolmaydi.
