# DESIGN.md — KOMPY.UZ dizayn qoidalari

Ushbu hujjat saytning yagona vizual manbai. Yangi UI va o'zgartirishlar shu qoidalarga mos bo'lishi kerak.

## 1. Ranglar

| Rol | Nomi | Hex | Izoh |
|---|---|---|---|
| Brend (asosiy) | `--primary` | `#4F46E5` | Asosiy harakatlar, link hover, aksent |
| Brend (to'q) | `--primary-dark` | `#4338CA` | Hover/pressed holat |
| Brend (eng to'q) | `--primary-deep` | `#111827` | To'q fon, footer |
| Brend (yengil) | `--primary-light` | `#EEF2FF` | Yengil fon/badge |
| Aksent | `--accent` | `#7C3AED` | Banner gradient, e'tibor |
| Matn (asosiy) | `--ink` | `#111827` | Sarlavha va asosiy matn |
| Matn (yumshoq) | `--ink-soft` | `#374151` | Ikkinchi darajali matn |
| Matn (xira) | `--muted` | `#6B7280` | Yordamchi matn, izoh |
| Fon (sahifa) | `--bg` | `#F6F7FB` | Sahifa foni |
| Fon (sirt) | `--surface` | `#FFFFFF` | Kartochka/panel foni |
| Fon (muqobil) | `--surface-alt` | `#EEF2FF` | Bo'lim/hover foni |
| Chegara | `--line` | `#E5E7EB` | Ajratgich, ramka |
| Xato | `--danger` | `#DC2626` | Xato matn/ramka |
| Xato (fon) | `--danger-soft` | `#FEF2F2` | Xato holati foni |

Qoidalar:
- Yangi rang kiritmang; kerak bo'lsa mavjud tokenlardan foydalaning.
- Matn va fon kontrasti yetarli bo'lsin (oddiy matn uchun kamida 4.5:1).
- Xato holati faqat `--danger` / `--danger-soft` bilan beriladi.

## 2. Shrift

- Asosiy shrift: `"Plus Jakarta Sans", system-ui, -apple-system, sans-serif`
- Sarlavha/shior shrift: `"Outfit", "Plus Jakarta Sans", sans-serif`
- Baza o'lcham: `16px` (body), qator balandligi: `1.6`
- Shriftlar Google Fonts orqali `frontend/index.html` da ulanadi (`display=swap`).

### Sarlavha va matn o'lchamlari

| Element | O'lcham | Qalinlik | Qator balandligi |
|---|---|---:|---:|
| H1 (hero) | `clamp(36px, 4.5vw, 64px)` | 800 | 1.05 |
| H2 (bo'lim) | `clamp(30px, 3vw, 42px)` | 800 | 1.1 |
| H3 (karta/blok) | `17px` | 700 | 1.35 |
| H4 (kichik sarlavha) | `14px` | 700 | 1.4 |
| Body (asosiy matn) | `16px` | 400 | 1.7 |
| Body small | `14px` | 400/500 | 1.5 |
| Caption/label | `11–12px` | 600/800 | 1.4 |
| Tugma matni | `14px` | 700 | 1 |

Sarlavhalarda `letter-spacing: -0.5px` … `-1.5px` (o'lchamga qarab) ishlatiladi.

## 3. Oraliqlar (faqat 4 ga karrali)

Faqat shu shkala ishlatiladi: `4, 8, 12, 16, 20, 24, 32, 40, 48, 56, 64, 80`.

- Ichki kichik bo'shliq: `8` / `12`
- Karta/panel padding: `16` / `20` / `24`
- Elementlar oralig'i: `8`, `12`, `16`, `24`
- Bo'limlar oralig'i (vertikal): `48` (mobil), `64` (desktop)
- Grid/gap: `12`, `16`, `20`, `24`

5px, 10px, 15px kabi 4 ga karrali bo'lmagan qiymatlar ishlatilmaydi.

## 4. Burchaklar (radius)

| Token | Qiymat | Qo'llanishi |
|---|---:|---|
| `--radius-sm` | `8px` | Kichik badge/input |
| `--radius-md` | `10px` | Tugma, input, mayda karta |
| `--radius-lg` | `14px` | Karta, panel |
| `--radius` | `14px` | Karta, panel |
| `--radius-xl` | `18px` | Katta panel/modal |
| `--radius-pill` | `999px` | Pill/chip |

## 5. Tugmalar

### Asosiy tugma (Primary)
- Fon: `#4F46E5`, matn: `#FFFFFF`
- Hover: `#4338CA`; bosilganda biroz pastga (transform yo'q yoki minimal)
- Balandlik: kamida `44px`; gorizontal padding: `24px`
- Radius: `10px`; shrift: `14px/700`
- Fokus: `2px` ko'rinarli outline/ring (`#4F46E5` atrofida)

### Ikkinchi tugma (Secondary / Outline)
- Fon: `#FFFFFF`, matn: `#111827`, chegara: `1px solid #E5E7EB`
- Hover: chegara/matn `#4F46E5`
- O'lcham va radius: asosiy tugma bilan bir xil (`min-height: 44px`, `radius: 10px`)

Umumiy: tugma matni aniq fe'l bo'lsin ("Savatga qo'shish", "Ko'rish"). Ikonka-tugma ham kamida `44x44px`.

## 6. Kartochka (Product/Card)

- Fon: `#FFFFFF`, chegara: `1px solid #E5E7EB`, radius: `14px`
- Soya (default): yengil (`0 8px 24px rgba(17,24,39,0.06)`)
- Hover: soyani kuchaytirish, `translateY(-4px)` gacha; chegara `#4F46E5` ohangiga yaqinlashadi
- Rasm maydoni: yuqorida, bir xil nisbat (cover), foni `#EEF2FF`
- Ichki padding: `16px` (mobil) / `20px` (desktop)
- Tarkib tartibi: rasm → brend/label → nom (2 qatorgacha) → narx → amal tugmasi
- Butun karta bosiladigan bo'lsa, pointer va aniq hover/fokus holati bo'lishi shart

## 7. Telefon qoidalari (mobile-first)

- Dizayn avval **390px** kenglik uchun qilinadi, keyin kattalashtiriladi.
- Breakpointlar (kontent bo'yicha): `560px`, `900px`.
- Katalog grid ustunlari:
  - `0–559px`: **1 ustun**
  - `560–899px`: **2 ustun**
  - `900px+`: **4 ustun**
- Bosiladigan narsa (tugma, link, ikonka, input balandligi) kamida **44x44px**.
- Matn o'qilishi: body 16px, satr uzunligi haddan oshmasin; yon padding kamida `16px`.
- Gorizontal scroll yo'q. Rasmlar `max-width: 100%`.

## 8. Rasmlar

- Illyustratsiya/ikonka uchun **SVG** ishlatiladi (vektor, sifat yo'qolmaydi).
- Foto/mahsulot rasmlari: **WebP**, kengligi `800px`, balandligi `600px` (4:3), sifati `80`.
- Har bir `<img>` da `width` va `height` atributlari bo'lishi shart (layout shift oldini oladi).
- Birinchi ekrandan pastdagi rasmlar: `loading="lazy"` va `decoding="async"`.
- Birinchi ekrandagi asosiy rasm: `loading="eager"` (yoki atributsiz) + `fetchpriority="high"`.
- SVG'ni WebP'ga o'tkazish tavsiya etilmaydi: vektor sifati yo'qoladi va fayl odatda kattalashadi.

## 9. Umumiy qoida

- Yangi komponent avval shu fayldagi tokenlarga moslanadi.
- Bir xil vazifa — bir xil komponent (tugma/karta/input ko'rinishi bir xil).
- Holatlar majburiy: default, hover, focus-visible, active, disabled, error (kerak joyda).
