# TEXNOUY.UZ do'koni API (Neon PostgreSQL bazasi bilan)
# Ishga tushirish: fastapi dev main.py  (yoki: uvicorn main:app --reload)
#
# Baza ulanish manzili DATABASE_URL muhit o'zgaruvchisidan olinadi.
# Ham `backend/.env`, ham loyiha ildizidagi `.env.local` (neon init yozgan) fayllari o'qiladi.

import os
from contextlib import asynccontextmanager
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException, Query, status
from pydantic import BaseModel, ConfigDict, Field
from psycopg.rows import dict_row
from psycopg_pool import ConnectionPool

BACKEND_PAPKA = Path(__file__).resolve().parent
load_dotenv(BACKEND_PAPKA.parent / ".env.local")
load_dotenv(BACKEND_PAPKA / ".env")

DATABASE_URL = os.getenv("DATABASE_URL")
if not DATABASE_URL:
    raise RuntimeError(
        "DATABASE_URL topilmadi. `backend/.env` yoki loyiha ildizidagi `.env.local` fayliga "
        "Neon connection string'ini yozing (neon env pull)."
    )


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


# Frontend (React) katalogidagi mahsulotlardan har bir toifa uchun bittadan tanlangan mahsulotlar.
# Baza bo'sh bo'lgandagina birinchi ishga tushirishda shu mahsulotlar bilan to'ldiriladi.
BOSHLANGICH_MAHSULOTLAR: list[tuple[int, str, str, int, bool]] = [
    (1, "Sony PlayStation 5 Pro 2TB (GTA 6 Ready)", "PlayStation", 10990000, True),
    (2, "TEXNOUY TITAN X90 - RTX 5090 32GB / Ryzen 9 9950X3D", "GTA 6 Kuchli PC", 49900000, True),
    (3, "Samsung Side-by-Side No-Frost 617L", "Muzlatgich", 11490000, False),
    (4, "LG AI DD Inverter Kir yuvish 8.5 kg", "Kir yuvish mashinasi", 5890000, True),
    (5, "Gree Bora Inverter 12 (35 m?) Konditsioner", "Konditsioner", 4950000, False),
    (6, 'Hisense 55" 4K QLED Smart TV', "Televizor", 6250000, True),
    (7, "DeLonghi Magnifica Evo Avtomat Kofemashina", "Oshxona texnikasi", 6790000, False),
    (8, "Roborock S8 LiDAR Robot Changyutgich", "Changyutgich", 5390000, True),
    (9, "Xiaomi Smart Air Purifier 4 Pro Havo tozalagich", "Iqlim nazorati", 2390000, False),
    (10, "Bosch Serie 6 Idish yuvish mashinasi (14 to'plam)", "Idish yuvish mashinasi", 7650000, False),
    (11, "Dyson V12 Detect Slim Simsiz Changyutgich", "Changyutgich", 7490000, True),
]

JADVAL_SQL = """
CREATE TABLE IF NOT EXISTS mahsulotlar (
    id      SERIAL PRIMARY KEY,
    nomi    TEXT   NOT NULL,
    toifa   TEXT   NOT NULL,
    narx    BIGINT NOT NULL CHECK (narx > 0),
    mashhur BOOLEAN NOT NULL DEFAULT FALSE
)
"""

USTUNLAR = "id, nomi, toifa, narx, mashhur"

pool: ConnectionPool | None = None


def bazani_tayyorlash() -> None:
    """Jadvalni yaratadi va bo'sh bo'lsa boshlang'ich mahsulotlarni qo'shadi."""
    assert pool is not None
    with pool.connection() as conn:
        conn.execute(JADVAL_SQL)
        soni = conn.execute("SELECT COUNT(*) AS soni FROM mahsulotlar").fetchone()["soni"]
        if soni == 0:
            with conn.cursor() as cur:
                cur.executemany(
                    "INSERT INTO mahsulotlar (id, nomi, toifa, narx, mashhur) "
                    "VALUES (%s, %s, %s, %s, %s)",
                    BOSHLANGICH_MAHSULOTLAR,
                )
        # SERIAL ketma-ketligini mavjud eng katta id dan davom ettiramiz
        conn.execute(
            "SELECT setval(pg_get_serial_sequence('mahsulotlar', 'id'), "
            "COALESCE((SELECT MAX(id) FROM mahsulotlar), 1))"
        )


@asynccontextmanager
async def umr_tsikli(_app: FastAPI):
    global pool
    pool = ConnectionPool(
        DATABASE_URL,
        min_size=1,
        max_size=5,
        open=False,
        kwargs={"row_factory": dict_row},
    )
    pool.open(wait=True)
    bazani_tayyorlash()
    try:
        yield
    finally:
        pool.close()


app = FastAPI(
    title="TEXNOUY.UZ do'koni API",
    description="TEXNOUY.UZ do'koni mahsulotlari uchun FastAPI + Neon PostgreSQL backend.",
    version="1.0.0",
    lifespan=umr_tsikli,
)


@app.get(
    "/",
    response_model=HolatJavobi,
    summary="API holati",
    description="API ishlayotganini va mahsulotlar sonini qaytaradi.",
)
def bosh_sahifa():
    assert pool is not None
    with pool.connection() as conn:
        soni = conn.execute("SELECT COUNT(*) AS soni FROM mahsulotlar").fetchone()["soni"]
    return {
        "xabar": "TEXNOUY.UZ do'koni API ishlayapti",
        "mahsulotlar_soni": soni,
        "hujjatlar": "/docs",
    }


@app.get("/mahsulotlar", response_model=list[Mahsulot], summary="Mahsulotlar ro'yxati")
def mahsulotlar_royxati(
    toifa: str | None = Query(default=None, description="Toifa nomi bo'yicha filtr"),
    max_narx: int | None = Query(default=None, gt=0, description="Shu narxdan arzon mahsulotlar"),
):
    """Barcha mahsulotlarni qaytaradi. `?toifa=...` va `?max_narx=...` bilan filtrlash mumkin."""
    assert pool is not None
    shartlar: list[str] = []
    qiymatlar: list[object] = []
    if toifa is not None:
        shartlar.append("lower(btrim(toifa)) = %s")
        qiymatlar.append(toifa.strip().casefold())
    if max_narx is not None:
        shartlar.append("narx < %s")
        qiymatlar.append(max_narx)
    sql = f"SELECT {USTUNLAR} FROM mahsulotlar"
    if shartlar:
        sql += " WHERE " + " AND ".join(shartlar)
    sql += " ORDER BY id"
    with pool.connection() as conn:
        return conn.execute(sql, qiymatlar).fetchall()


@app.get("/mahsulotlar/mashhur", response_model=list[Mahsulot], summary="Mashhur mahsulotlar")
def mashhur_mahsulotlar():
    """Faqat mashhur deb belgilangan mahsulotlarni qaytaradi."""
    assert pool is not None
    with pool.connection() as conn:
        return conn.execute(
            f"SELECT {USTUNLAR} FROM mahsulotlar WHERE mashhur = TRUE ORDER BY id"
        ).fetchall()


@app.get("/statistika", response_model=StatistikaJavobi, summary="Statistika")
def statistika():
    """Mahsulotlar soni va o'rtacha narxni qaytaradi."""
    assert pool is not None
    with pool.connection() as conn:
        qator = conn.execute(
            "SELECT COUNT(*) AS soni, COALESCE(SUM(narx), 0) AS yigindi FROM mahsulotlar"
        ).fetchone()
    soni, yigindi = qator["soni"], qator["yigindi"]
    ortacha = round(yigindi / soni) if soni else 0
    return {"mahsulotlar_soni": soni, "ortacha_narx": ortacha}


@app.post(
    "/mahsulotlar",
    response_model=Mahsulot,
    status_code=status.HTTP_201_CREATED,
    summary="Yangi mahsulot qo'shish",
)
def mahsulot_qoshish(yangi: MahsulotYaratish):
    """Yangi mahsulotni bazaga qo'shadi va unga avtomatik id beradi."""
    assert pool is not None
    with pool.connection() as conn:
        return conn.execute(
            "INSERT INTO mahsulotlar (nomi, toifa, narx, mashhur) "
            "VALUES (%s, %s, %s, %s) RETURNING " + USTUNLAR,
            (yangi.nomi, yangi.toifa, yangi.narx, yangi.mashhur),
        ).fetchone()


@app.get("/mahsulotlar/{id}", response_model=Mahsulot, summary="Bitta mahsulot")
def bitta_mahsulot(id: int):
    """Bitta mahsulotni id bo'yicha topadi; topilmasa 404 qaytaradi."""
    assert pool is not None
    with pool.connection() as conn:
        mahsulot = conn.execute(
            f"SELECT {USTUNLAR} FROM mahsulotlar WHERE id = %s", (id,)
        ).fetchone()
    if mahsulot is not None:
        return mahsulot
    raise HTTPException(
        status_code=404,
        detail="Kechirasiz, bu ID bilan mahsulot do'konimizda yo'q",
    )
