# TEXNOUY.UZ do'koni API
# Ishga tushirish: fastapi dev main.py  (yoki: uvicorn main:app --reload)

from fastapi import FastAPI, HTTPException, Query, status
from pydantic import BaseModel, ConfigDict, Field


class Mahsulot(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "id": 12,
                "nomi": "Samsung EcoBubble 9 kg + AddWash",
                "toifa": "Kir yuvish mashinasi",
                "narx": 6790000,
                "mashhur": False,
            }
        }
    )

    id: int = Field(description="Mahsulotning unikal raqami")
    nomi: str = Field(description="Mahsulot nomi")
    toifa: str = Field(description="Mahsulot toifasi")
    narx: int = Field(description="Narx, so'mda")
    mashhur: bool = Field(default=False, description="Mashhur bo'lsa True")


class HolatJavobi(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "xabar": "TEXNOUY.UZ do'koni API ishlayapti",
                "mahsulotlar_soni": 11,
                "hujjatlar": "/docs",
            }
        }
    )

    xabar: str = Field(description="API holati haqida xabar")
    mahsulotlar_soni: int = Field(description="Ro'yxatdagi mahsulotlar soni")
    hujjatlar: str = Field(description="Hujjatlar manzili")


class StatistikaJavobi(BaseModel):
    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "mahsulotlar_soni": 11,
                "ortacha_narx": 10834545,
            }
        }
    )

    mahsulotlar_soni: int = Field(description="Ro'yxatdagi mahsulotlar soni")
    ortacha_narx: int = Field(description="Mahsulotlarning o'rtacha narxi, so'mda")


class MahsulotYaratish(BaseModel):
    """Yangi mahsulot qo'shish uchun ma'lumotlar (id avtomatik beriladi)."""

    model_config = ConfigDict(
        json_schema_extra={
            "example": {
                "nomi": "Samsung EcoBubble 9 kg + AddWash",
                "toifa": "Kir yuvish mashinasi",
                "narx": 6790000,
                "mashhur": False,
            }
        }
    )

    nomi: str = Field(min_length=2, max_length=120, description="Mahsulot nomi (kamida 2 ta belgi)")
    toifa: str = Field(min_length=2, max_length=60, description="Mahsulot toifasi (kamida 2 ta belgi)")
    narx: int = Field(gt=0, le=1_000_000_000, description="Narx so'mda, 0 dan katta bo'lishi kerak")
    mashhur: bool = Field(default=False, description="Mashhur bo'lsa True")


# Frontend (React) katalogidagi mahsulotlardan har bir toifa uchun bittadan tanlangan mahsulotlar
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
    {
        "id": 11,
        "nomi": "Dyson V12 Detect Slim Simsiz Changyutgich",
        "toifa": "Changyutgich",
        "narx": 7490000,
        "mashhur": True,
    },
]


app = FastAPI(
    title="TEXNOUY.UZ do'koni API",
    description="TEXNOUY.UZ do'koni mahsulotlari uchun oddiy FastAPI backend.",
    version="1.0.0",
)


@app.get(
    "/",
    response_model=HolatJavobi,
    summary="API holati",
    description="API ishlayotganini va mahsulotlar sonini qaytaradi.",
)
def bosh_sahifa():
    return {
        "xabar": "TEXNOUY.UZ do'koni API ishlayapti",
        "mahsulotlar_soni": len(MAHSULOTLAR),
        "hujjatlar": "/docs",
    }


@app.get("/mahsulotlar", response_model=list[Mahsulot], summary="Mahsulotlar ro'yxati")
def mahsulotlar_royxati(
    toifa: str | None = Query(default=None, description="Toifa nomi bo'yicha filtr"),
    max_narx: int | None = Query(default=None, gt=0, description="Shu narxdan arzon mahsulotlar"),
):
    """Barcha mahsulotlarni qaytaradi. `?toifa=...` va `?max_narx=...` bilan filtrlash mumkin."""
    natija = MAHSULOTLAR
    if toifa is not None:
        qidirilgan = toifa.strip().casefold()
        natija = [m for m in natija if m["toifa"].casefold() == qidirilgan]
    if max_narx is not None:
        natija = [m for m in natija if m["narx"] < max_narx]
    return natija


@app.get("/mahsulotlar/mashhur", response_model=list[Mahsulot], summary="Mashhur mahsulotlar")
def mashhur_mahsulotlar():
    """Faqat mashhur deb belgilangan mahsulotlarni qaytaradi."""
    return [m for m in MAHSULOTLAR if m["mashhur"]]


@app.get("/statistika", response_model=StatistikaJavobi, summary="Statistika")
def statistika():
    """Mahsulotlar soni va o'rtacha narxni qaytaradi."""
    soni = len(MAHSULOTLAR)
    ortacha = round(sum(m["narx"] for m in MAHSULOTLAR) / soni) if soni else 0
    return {"mahsulotlar_soni": soni, "ortacha_narx": ortacha}


@app.post(
    "/mahsulotlar",
    response_model=Mahsulot,
    status_code=status.HTTP_201_CREATED,
    summary="Yangi mahsulot qo'shish",
)
def mahsulot_qoshish(yangi: MahsulotYaratish):
    """Yangi mahsulotni ro'yxatga qo'shadi va unga avtomatik id beradi."""
    yangi_id = max((m["id"] for m in MAHSULOTLAR), default=0) + 1
    mahsulot = {"id": yangi_id, **yangi.model_dump()}
    MAHSULOTLAR.append(mahsulot)
    return mahsulot


@app.get("/mahsulotlar/{id}", response_model=Mahsulot, summary="Bitta mahsulot")
def bitta_mahsulot(id: int):
    """Bitta mahsulotni id bo'yicha topadi; topilmasa 404 qaytaradi."""
    for m in MAHSULOTLAR:
        if m["id"] == id:
            return m
    raise HTTPException(
        status_code=404,
        detail="Kechirasiz, bu ID bilan mahsulot do'konimizda yo'q",
    )
