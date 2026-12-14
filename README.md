# KOMPY.UZ

Kompyuter aksessuarlari uchun onlayn do'kon: klaviatura, sichqoncha, quloqchin va monitorlar.

## Sayt

- Netlify: <!-- deploydan keyin havolani qo'shing -->

## Skrinshot

![KOMPY.UZ bosh sahifasi](docs/screenshot.jpg)

## Lokal ishga tushirish

```bash
cd frontend
npm install
npm run dev
```

## Production build

```bash
cd frontend
npm run build
```

Build natijasi `frontend/dist/` papkasiga chiqadi. Netlify sozlamalari repo ildizidagi
`netlify.toml` orqali berilgan: `base = "frontend"`, `command = "npm run build"`,
`publish = "dist"`.

## Tuzilma

- `frontend/` — Vite + React ilova (React 18, Vite 5, oddiy CSS)
- `netlify.toml` — Netlify build sozlamalari
- `DESIGN.md` — dizayn qoidalari
- `CLAUDE.md` — loyiha qoidalari
