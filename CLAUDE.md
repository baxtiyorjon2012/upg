# Loyiha qoidalari

- Dizayn — DESIGN.md bo'yicha.

## Loyiha tuzilmasi

- `frontend/` — React (Vite) do'kon interfeysi.
- `backend/` — FastAPI (Python) API; virtual muhit `backend/.venv/` (git'ga qo'shilmaydi), kutubxonalar `backend/requirements.txt` da.
- `backend/main.py` — TEXNOUY.UZ do'koni mahsulotlari API'si (`/mahsulotlar`, `/mahsulotlar/mashhur`, `/mahsulotlar/{id}`).

## Qoidalar

- Backend vazifasida `frontend/` papkasiga tegma.
- Backend'ni ishga tushirish: `backend/.venv/Scripts/python -m uvicorn main:app --reload` yoki `fastapi dev main.py`.
