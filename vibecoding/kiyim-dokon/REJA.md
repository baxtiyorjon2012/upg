# REJA (kiyim-dokon)

## Maqsad
Oddiy React do'kon loyihasi: kiyim mahsulotlari ro'yxati, toifalar filtri, qidiruv va savat.

## Bosqichlar
1. Vite + React loyiha yaratish.
2. `AGENTS.md` va loyiha tuzilmasini tayyorlash.
3. `products.json` va rasmlarni joylash.
4. Komponentlar:
   - `Header` (logo, qidiruv, savat soni)
   - `Banner` (sarlavha va matn props)
   - `Toifalar` (toifalar ro'yxati props)
   - `Kartochka` (mahsulot props: nomi, narx, rasm, tavsif)
   - `Footer`
5. `App.jsx` da state: qidiruv, tanlangan toifa, savat (localStorage bilan).
6. Oddiy o'zgarishlar:
   - `Footer.jsx` matnini qo'lda o'zgartirish
   - `Kartochka.jsx` ga `<p>{mahsulot.tavsif}</p>` qo'shish
7. `npm run dev` bilan tekshirish (Console xatosiz).
8. Git repo ochish, commit, GitHub'ga push (`node_modules` ketmasligi kerak).

## Tekshirish
- 4+ komponent ishlaydi
- JSON'dan mahsulotlar chiqadi
- Rasmlar ko'rinadi
- Qidiruv + toifa filtri birga ishlaydi
- Savat soni headerda yangilanadi
- Sahifa yangilansa savat saqlanadi
