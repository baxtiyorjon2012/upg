# Qaldirg'och do'koni API
# Ishga tushirish: uvicorn main:app --reload  (yoki: fastapi dev main.py)

from fastapi import FastAPI, HTTPException, Query
from pydantic import BaseModel


class Mahsulot(BaseModel):
    id: int
    nomi: str
    toifa: str
    narx: int
    mashhur: bool = False


# Frontend (React) katalogidagi mahsulotlardan har bir toifa uchun bittadan tanlangan 10 ta mahsulot
MAHSULOTLAR: list[dict] = [
    {
        "id": 1,
        "nomi": "Sony PlayStation 5 Pro 2TB (GTA 6 Ready)",
        "toifa": "PlayStation",
        "narx": 10990000,
        "mashhur": True,
    },
    {
        "id": 2,
        "nomi": "TEXNOUY TITAN X90 — RTX 5090 32GB / Ryzen 9 9950X3D",
        "toifa": "GTA 6 Kuchli PC",
        "narx": 49900000,
        "mashhur": True,
    },
    {
        "id": 3,
        "nomi": "Samsung Side-by-Side No-Frost 617L",
        "toifa": "Muzlatgich",
        "narx": 11490000,
        "mashhur": False,
    },
    {
        "id": 4,
        "nomi": "LG AI DD Inverter Kir yuvish 8.5 kg",
        "toifa": "Kir yuvish mashinasi",
        "narx": 5890000,
        "mashhur": True,
    },
    {
        "id": 5,
        "nomi": "Gree Bora Inverter 12 (35 m²) Konditsioner",
        "toifa": "Konditsioner",
        "narx": 4950000,
        "mashhur": False,
    },
    {
        "id": 6,
        "nomi": 'Hisense 55" 4K QLED Smart TV',
        "toifa": "Televizor",
        "narx": 6250000,
        "mashhur": True,
    },
    {
        "id": 7,
        "nomi": "DeLonghi Magnifica Evo Avtomat Kofemashina",
        "toifa": "Oshxona texnikasi",
        "narx": 6790000,
        "mashhur": False,
    },
    {
        "id": 8,
        "nomi": "Roborock S8 LiDAR Robot Changyutgich",
        "toifa": "Changyutgich",
        "narx": 5390000,
        "mashhur": True,
    },
    {
        "id": 9,
        "nomi": "Xiaomi Smart Air Purifier 4 Pro Havo tozalagich",
        "toifa": "Iqlim nazorati",
        "narx": 2390000,
        "mashhur": False,
    },
    {
        "id": 10,
        "nomi": "Bosch Serie 6 Idish yuvish mashinasi (14 to‘plam)",
        "toifa": "Idish yuvish mashinasi",
        "narx": 7650000,
        "mashhur": False,
    },
]


app = FastAPI(
    title="Qaldirg'och do'koni API",
    description="Qaldirg'och do'koni mahsulotlari uchun oddiy FastAPI backend.",
    version="1.0.0",
)


@app.get("/")
def bosh_sahifa():
    return {
        "xabar": "Qaldirg'och do'koni API ishlayapti",
        "mahsulotlar_soni": len(MAHSULOTLAR),
        "hujjatlar": "/docs",
    }


@app.get("/mahsulotlar", response_model=list[Mahsulot])
def mahsulotlar_royxati(
    toifa: str | None = Query(default=None, description="Toifa nomi bo'yicha filtr"),
):
    """Barcha mahsulotlar; ?toifa=... berilsa — faqat shu toifadagilar."""
    if toifa is None:
        return MAHSULOTLAR
    qidirilgan = toifa.strip().casefold()
    return [m for m in MAHSULOTLAR if m["toifa"].casefold() == qidirilgan]


@app.get("/mahsulotlar/mashhur", response_model=list[Mahsulot])
def mashhur_mahsulotlar():
    """Faqat mashhur mahsulotlar."""
    return [m for m in MAHSULOTLAR if m["mashhur"]]


@app.get("/mahsulotlar/{id}", response_model=Mahsulot)
def bitta_mahsulot(id: int):
    """Bitta mahsulot; topilmasa 404 va 'Mahsulot topilmadi'."""
    for m in MAHSULOTLAR:
        if m["id"] == id:
            return m
    raise HTTPException(status_code=404, detail="Mahsulot topilmadi")
