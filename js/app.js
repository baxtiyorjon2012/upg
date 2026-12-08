(function () {
    'use strict';

    const CART_KEY = 'texnouy_cart_v1';
    const FAV_KEY = 'texnouy_favs_v1';
    const RECENT_KEY = 'texnouy_recent_v1';
    const RGB_KEY = 'texnouy_rgb_v1';
    const PROMO_KEY = 'texnouy_promo_v1';
    const BASE = (document.body && document.body.dataset.base) || '.';
    const PAGE = (document.body && document.body.dataset.page) || 'home';

    const CATEGORIES = [
        { id: 'playstation', title: 'PlayStation', img: 'images/ps5-pro.svg' },
        { id: 'gaming-pc', title: 'GTA 6 Kuchli PC', img: 'images/gaming-pc.svg' },
        { id: 'muzlatgich', title: 'Muzlatgichlar', img: 'images/fridge.svg' },
        { id: 'kir-yuvish', title: 'Kir yuvish', img: 'images/washer.svg' },
        { id: 'konditsioner', title: 'Konditsionerlar', img: 'images/ac.svg' },
        { id: 'televizor', title: 'Televizorlar', img: 'images/tv.svg' },
        { id: 'oshxona', title: 'Oshxona texnikasi', img: 'images/coffee.svg' },
        { id: 'changyutgich', title: 'Changyutgichlar', img: 'images/vacuum.svg' },
        { id: 'iqlim', title: 'Iqlim nazorati', img: 'images/purifier.svg' },
        { id: 'idish-yuvish', title: 'Idish yuvish', img: 'images/dishwasher.svg' }
    ];

    const PRODUCTS = [
        // 0. PlayStation & Konsollar (4)
        {
            id: 'ps5-pro-2tb',
            name: 'Sony PlayStation 5 Pro 2TB (GTA 6 Ready)',
            brand: 'Sony',
            category: 'playstation',
            categoryLabel: 'PlayStation',
            badge: 'PS5 Pro 2TB',
            price: 10990000,
            oldPrice: 12490000,
            rating: 5.0,
            reviews: 286,
            img: 'images/ps5-pro.svg',
            shortSpec: '2TB Ultra-Fast SSD • 4K 120Hz / 8K • PSSR Ray Tracing',
            colors: ['Oq / Qora Pro', 'Midnight Black'],
            description: 'GTA 6 va eng zamonaviy AAA o‘yinlarni maksimal 4K 120Hz va ilg‘or Ray Tracing sifatida ishga tushiruvchi eng kuchli Sony PlayStation 5 Pro konsoli. 2TB tezkor SSD va Wi-Fi 7 bilan.',
            highlights: [
                'PSSR (AI Upscaling) — kristalldek tiniq 4K 60/120 FPS',
                '2TB NVMe SSD — o‘nlab yirik o‘yinlar uchun ulkan xotira',
                'DualSense Haptic Feedback pulti to‘plamda'
            ],
            specs: [
                ['Ichki xotira', '2 TB Ultra-High Speed SSD'],
                ['Grafika quvvati', '16.7 TFLOPS RDNA + Ray Tracing'],
                ['Tasvir chiqishi', '4K 120Hz / 8K HDR10'],
                ['Tarmoq', 'Wi-Fi 7 + Gigabit LAN'],
                ['To‘plamda', '1× DualSense pult, HDMI 2.1'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'ps5-slim-1tb',
            name: 'Sony PlayStation 5 Slim 1TB + 2 ta DualSense',
            brand: 'Sony',
            category: 'playstation',
            categoryLabel: 'PlayStation',
            badge: '2× Pult',
            price: 7490000,
            oldPrice: 8590000,
            rating: 4.9,
            reviews: 342,
            img: 'images/ps5-pro.svg',
            shortSpec: '1TB SSD • 2 ta original DualSense • 4K HDR',
            colors: ['Oq klassik'],
            description: 'Do‘stlar va oila bilan birga FC 26, Mortal Kombat va GTA o‘ynash uchun tayyor 2 ta original DualSense pultli PlayStation 5 Slim to‘plami.',
            highlights: [
                'Ixcham va yengil Slim korpus (30% kichikroq)',
                '2 ta original DualSense simsiz geympad',
                '3D Tempest AudioTex ovoz effekti'
            ],
            specs: [
                ['Ichki xotira', '1 TB NVMe SSD'],
                ['Protsessor', 'AMD Zen 2 (8 yadro)'],
                ['Tasvir', '4K 120Hz gacha'],
                ['Pultlar soni', '2 dona DualSense'],
                ['Diskovod', 'Ultra HD Blu-ray'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'ps5-pro-oled-bundle',
            name: 'PS5 Pro 2TB + 55" 4K QLED TV Gaming To‘plam',
            brand: 'Sony + Hisense',
            category: 'playstation',
            categoryLabel: 'PlayStation',
            badge: 'Mega To‘plam',
            price: 16290000,
            oldPrice: 19980000,
            rating: 5.0,
            reviews: 64,
            img: 'images/ps5-pro.svg',
            shortSpec: 'PS5 Pro 2TB + 55" 4K QLED 120Hz Game Mode',
            colors: ['Qora / Oq To‘plam'],
            description: 'Uyingizda haqiqiy o‘yin kinoteatri yaratish uchun PS5 Pro 2TB konsoli va 55 dyuymli 4K QLED televizor birgalikda maxsus chegirmali narxda.',
            highlights: [
                'Alohida olgandan 3 690 000 so‘m arzonroq',
                'HDMI 2.1 kabeli va VRR / ALLM qo‘llab-quvvatlashi',
                'Bepul yetkazib berish va sozlab berish'
            ],
            specs: [
                ['Konsol', 'Sony PS5 Pro 2TB'],
                ['Televizor', 'Hisense 55" 4K QLED'],
                ['O‘yin rejimi', '120Hz / Dolby Vision'],
                ['Pult', 'DualSense Wireless'],
                ['Yetkazish', 'Toshkentda bugun bepul'],
                ['Kafolat', '2 yil to‘liq kafolat']
            ]
        },
        {
            id: 'ps-vr2-edge',
            name: 'PlayStation VR2 + DualSense Edge Pro To‘plam',
            brand: 'Sony',
            category: 'playstation',
            categoryLabel: 'PlayStation',
            badge: '4K OLED VR',
            price: 9290000,
            oldPrice: 10800000,
            rating: 4.9,
            reviews: 51,
            img: 'images/dualsense.svg',
            shortSpec: '4K HDR OLED VR • Eye Tracking • DualSense Edge',
            colors: ['Oq / Qora Pro'],
            description: 'Virtual reallik olamiga sho‘ng‘ish uchun 4K OLED PS VR2 shlemi va almashtiriladigan stiklar hamda orqa tugmalarga ega professional DualSense Edge pulti.',
            highlights: [
                'Har bir ko‘z uchun 2000×2040 OLED 120Hz ekran',
                'Ko‘z harakatini kuzatish (Eye Tracking) texnologiyasi',
                'DualSense Edge pro-geympad qattiq g‘ilofi bilan'
            ],
            specs: [
                ['VR Ekran', '4K HDR OLED (120Hz)'],
                ['Ko‘rish burchagi', '110° keng panorama'],
                ['Kuzatuv', '4 ta kamera + Eye Tracking'],
                ['Pro Pult', 'DualSense Edge (orqa tugmalar)'],
                ['Ulanish', 'Bitta USB-C kabel (PS5 uchun)'],
                ['Kafolat', '1 yil rasmiy kafolat']
            ]
        },

        // 0b. GTA 6 Kuchli PC & Flagship Kompyuterlar (4)
        {
            id: 'pc-gta6-titan-5090',
            name: 'TEXNOUY TITAN X90 — RTX 5090 32GB / Ryzen 9 9950X3D',
            brand: 'Custom Flagship',
            category: 'gaming-pc',
            categoryLabel: 'GTA 6 Kuchli PC',
            badge: 'GTA 6 ULTRA',
            price: 49900000,
            oldPrice: 56500000,
            rating: 5.0,
            reviews: 47,
            img: 'images/gaming-pc.svg',
            shortSpec: 'RTX 5090 32GB • 64GB DDR5 • 4TB Gen5 SSD • ARGB Suvli sovutish',
            colors: ['ARGB Qora Shisha', 'ARGB Oq Snow'],
            description: 'Dunyodagi eng kuchli zamonaviy flagman kompyuter! GTA 6 ni 4K Ultra + Path Tracing rejimida 120+ FPS da ko‘tarish, 8K video montaj va sun’iy intellekt loyihalari uchun yig‘ilgan monstr.',
            highlights: [
                'NVIDIA GeForce RTX 5090 32GB GDDR7 — mutlaq rekord quvvat',
                'AMD Ryzen 9 9950X3D (16 yadro) + 360mm ARGB LCD suvli sovutish',
                '7 ta sinxron yorqin ARGB kuler + panoramali shisha korpus'
            ],
            specs: [
                ['Videokarta', 'RTX 5090 32GB GDDR7'],
                ['Protsessor', 'Ryzen 9 9950X3D (5.7 GHz)'],
                ['Operativ xotira', '64GB DDR5 6400MHz ARGB'],
                ['SSD Xotira', '4TB PCIe 5.0 NVMe (14 000 MB/s)'],
                ['Blok pitaniya', '1200W 80+ Platinum ATX 3.1'],
                ['Kafolat', '3 yil rasmiy servis']
            ]
        },
        {
            id: 'pc-gta6-apex-5080',
            name: 'CYBER APEX G80 — RTX 5080 16GB / Core Ultra 9 285K',
            brand: 'Custom Pro',
            category: 'gaming-pc',
            categoryLabel: 'GTA 6 Kuchli PC',
            badge: 'RTX 5080',
            price: 31900000,
            oldPrice: 36400000,
            rating: 4.9,
            reviews: 82,
            img: 'images/gaming-pc.svg',
            shortSpec: 'RTX 5080 16GB • Core Ultra 9 • 48GB DDR5 • ARGB',
            colors: ['ARGB Qora Titan'],
            description: 'GTA 6, Cyberpunk 2077 va barcha zamonaviy o‘yinlarni 2K/4K Ultra sozlamalarda DLSS 4 bilan o‘ynash hamda striming uchun eng optimal zamonaviy kompyuter.',
            highlights: [
                'RTX 5080 16GB GDDR7 — DLSS 4 Multi-Frame Generation',
                'Intel Core Ultra 9 285K (24 yadro) + Z890 plata',
                'Yorqin ARGB kulerlar va sokin 360mm radiator'
            ],
            specs: [
                ['Videokarta', 'RTX 5080 16GB GDDR7'],
                ['Protsessor', 'Intel Core Ultra 9 285K (24 yadro)'],
                ['Operativ xotira', '48GB DDR5 6400MHz'],
                ['SSD Xotira', '2TB PCIe 5.0 NVMe SSD'],
                ['Sovutish', '360mm ARGB Liquid + 6× Fan'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'pc-gta6-nova-4090',
            name: 'PHANTOM PRO 4090 — RTX 4090 24GB / Ryzen 7 9800X3D',
            brand: 'Custom Gaming',
            category: 'gaming-pc',
            categoryLabel: 'GTA 6 Kuchli PC',
            badge: '9800X3D',
            price: 34500000,
            oldPrice: 39200000,
            rating: 4.9,
            reviews: 109,
            img: 'images/gaming-pc.svg',
            shortSpec: 'RTX 4090 24GB • Ryzen 7 9800X3D • 32GB DDR5 • ARGB',
            colors: ['ARGB Qora'],
            description: 'O‘yinlar uchun eng tezkor 3D V-Cache protsessori Ryzen 7 9800X3D va afsonaviy RTX 4090 24GB videokartasi bilan yig‘ilgan ultra-kuchli gaming kompyuter.',
            highlights: [
                'Ryzen 7 9800X3D — e-sport va GTA 6 uchun maksimal FPS',
                '24GB VRAM — 4K teksturalar va Unreal Engine 5 uchun',
                'Boshqariladigan ARGB yoritish tizimi'
            ],
            specs: [
                ['Videokarta', 'RTX 4090 24GB GDDR6X'],
                ['Protsessor', 'AMD Ryzen 7 9800X3D'],
                ['Operativ xotira', '32GB DDR5 6000MHz CL30'],
                ['SSD Xotira', '2TB Samsung 990 Pro NVMe'],
                ['Blok pitaniya', '1000W 80+ Gold'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'laptop-rog-strix-5090',
            name: 'ASUS ROG Strix SCAR 18 (2026) — RTX 5090 / 64GB',
            brand: 'ASUS ROG',
            category: 'gaming-pc',
            categoryLabel: 'GTA 6 Kuchli PC',
            badge: '240Hz Mini-LED',
            price: 41900000,
            oldPrice: 46800000,
            rating: 5.0,
            reviews: 39,
            img: 'images/gaming-laptop.svg',
            shortSpec: '18" 240Hz Mini-LED • RTX 5090 24GB • Core Ultra 9 • RGB',
            colors: ['Off Black RGB'],
            description: 'Stol kompyuteridan qolishmaydigan dunyodagi eng kuchli zamonaviy noutbuk. 18 dyuymli Nebula HDR Mini-LED ekran, suyuq metall sovutish va 360° Aura Sync RGB chiroqlari bilan.',
            highlights: [
                '18" 2.5K 240Hz Nebula HDR Mini-LED (1100 nit yorqinlik)',
                'RTX 5090 Laptop GPU + Intel Core Ultra 9 275HX',
                'Tri-Fan sovutish + Per-Key RGB klaviatura va lightbar'
            ],
            specs: [
                ['Videokarta', 'RTX 5090 24GB (175W TGP)'],
                ['Protsessor', 'Intel Core Ultra 9 275HX'],
                ['Ekran', '18" 2560×1600 240Hz Mini-LED'],
                ['Xotira', '64GB DDR5 + 2TB PCIe 5.0 SSD'],
                ['Tarmoq', 'Wi-Fi 7 + Thunderbolt 5'],
                ['Kafolat', '2 yil xalqaro kafolat']
            ]
        },

        // 1. Muzlatgichlar (3)
        {
            id: 'fridge-samsung-nofrost',
            name: 'Samsung Side-by-Side No-Frost 617L',
            brand: 'Samsung',
            category: 'muzlatgich',
            categoryLabel: 'Muzlatgich',
            badge: 'A+++',
            price: 11490000,
            oldPrice: 13800000,
            rating: 4.9,
            reviews: 142,
            img: 'images/fridge.svg',
            shortSpec: '617 L • Total No Frost • Digital Inverter',
            colors: ['Kumushrang titan', 'Qora grafit'],
            description: 'Katta oilalar uchun mo‘ljallangan ikki eshikli aqlli muzlatgich. Twin Cooling Plus tizimi meva va sabzavotlarni 2 baravar uzoqroq yangi saqlaydi, Digital Inverter kompressori esa sokin va tejamkor ishlaydi.',
            highlights: [
                'Total No Frost — muzlab qolishsiz avtomatik sovutish',
                'Suv va muz dispenseri bilan jihozlangan',
                'Kompressorga 10 yillik rasmiy kafolat'
            ],
            specs: [
                ['Umumiy hajmi', '617 litr'],
                ['Energiya klassi', 'A+++ (yiliga 380 kVt)'],
                ['Kompressor', 'Digital Inverter'],
                ['Shovqin darajasi', '37 dB (juda sokin)'],
                ['O‘lchamlari (B×E×Ch)', '178 × 91 × 71 sm'],
                ['Kafolat', '3 yil to‘liq / 10 yil motor']
            ]
        },
        {
            id: 'fridge-lg-doorcooling',
            name: 'LG DoorCooling+ Total No-Frost 384L',
            brand: 'LG',
            category: 'muzlatgich',
            categoryLabel: 'Muzlatgich',
            badge: 'A++',
            price: 7850000,
            oldPrice: 9200000,
            rating: 4.8,
            reviews: 118,
            img: 'images/fridge.svg',
            shortSpec: '384 L • DoorCooling+ • Smart Inverter',
            colors: ['Kumushrang', 'Oq'],
            description: 'Eshik qismidan ham sovuq havo beruvchi DoorCooling+ texnologiyasi tufayli ichimliklar va mahsulotlar 32% tezroq soviydi.',
            highlights: [
                'FreshBalancer namlikni saqlash qutisi',
                'ThinQ Wi-Fi orqali haroratni boshqarish',
                'Sokin 36 dB ishlash rejimi'
            ],
            specs: [
                ['Umumiy hajmi', '384 litr (277L + 107L)'],
                ['Energiya klassi', 'A++'],
                ['Kompressor', 'Smart Inverter'],
                ['Shovqin darajasi', '36 dB'],
                ['O‘lchamlari (B×E×Ch)', '203 × 59.5 × 68.2 sm'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'fridge-artel-inverter',
            name: 'Artel HD 455 RWEN Inverter Muzlatgich 350L',
            brand: 'Artel',
            category: 'muzlatgich',
            categoryLabel: 'Muzlatgich',
            badge: 'No Frost',
            price: 5290000,
            oldPrice: 6150000,
            rating: 4.7,
            reviews: 205,
            img: 'images/fridge.svg',
            shortSpec: '350 L • No Frost • Tungi LED yoritish',
            colors: ['Kulrang metallik', 'Oq'],
            description: 'O‘zbekiston iqlimiga moslashtirilgan, kuchlanish o‘zgarishiga chidamli va keng javonli iqtisodiy No-Frost muzlatgich.',
            highlights: [
                'Multi Air Flow — har bir tokchada bir xil harorat',
                'Super Freeze tezkor muzlatish rejimi',
                'Chiniqqan shisha tokchalar (150 kg gacha)'
            ],
            specs: [
                ['Umumiy hajmi', '350 litr'],
                ['Energiya klassi', 'A+'],
                ['Muzlatish quvvati', '12 kg / sutka'],
                ['Shovqin darajasi', '40 dB'],
                ['O‘lchamlari', '185 × 60 × 65 sm'],
                ['Kafolat', '3 yil rasmiy servis']
            ]
        },

        // 2. Kir yuvish (3)
        {
            id: 'washer-lg-ai-dd',
            name: 'LG AI DD Inverter Kir yuvish 8.5 kg',
            brand: 'LG',
            category: 'kir-yuvish',
            categoryLabel: 'Kir yuvish mashinasi',
            badge: 'AI DD',
            price: 5890000,
            oldPrice: 7100000,
            rating: 4.9,
            reviews: 198,
            img: 'images/washer.svg',
            shortSpec: '8.5 kg • 1400 ayl/daq • Bug‘da yuvish',
            colors: ['Oq marvarid', 'Kumushrang'],
            description: 'Mato turini sun’iy intellekt yordamida aniqlab, baraban harakatini avtomatik moslaydigan zamonaviy kir yuvish mashinasi. Steam+ bug‘ funksiyasi allergenlarni 99.9% gacha yo‘q qiladi.',
            highlights: [
                'To‘g‘ridan-to‘g‘ri uzatmali Inverter Direct Drive motor',
                '14 daqiqalik tezkor yuvish rejimi',
                'Wi-Fi va LG ThinQ ilovasi orqali boshqaruv'
            ],
            specs: [
                ['Yuklash sig‘imi', '8.5 kg'],
                ['Siqish tezligi', '1400 ayl/daq'],
                ['Energiya klassi', 'A+++'],
                ['Bug‘ funksiyasi', 'Steam+ (gigiyenik)'],
                ['O‘lchamlari (B×E×Ch)', '85 × 60 × 47 sm'],
                ['Kafolat', '3 yil (motor 10 yil)']
            ]
        },
        {
            id: 'washer-samsung-ecobubble',
            name: 'Samsung EcoBubble 9 kg + AddWash',
            brand: 'Samsung',
            category: 'kir-yuvish',
            categoryLabel: 'Kir yuvish mashinasi',
            badge: 'EcoBubble',
            price: 6790000,
            oldPrice: 8100000,
            rating: 4.9,
            reviews: 134,
            img: 'images/washer.svg',
            shortSpec: '9 kg • EcoBubble • Unutilgan kir eshikchasi',
            colors: ['Oq', 'Qora inox'],
            description: 'Kukunni havo pufakchalariga aylantirib, sovuq suvda ham chuqur dog‘larni ketkazuvchi EcoBubble texnologiyali 9 kg kir yuvish mashinasi.',
            highlights: [
                'AddWash — yuvish vaqtida kiyim qo‘shish imkoniyati',
                'Hygiene Steam antibakterial bug‘ tozalash',
                'Barabanni avtomatik tozalash (Drum Clean)'
            ],
            specs: [
                ['Yuklash sig‘imi', '9.0 kg'],
                ['Siqish tezligi', '1400 ayl/daq'],
                ['Energiya klassi', 'A+++'],
                ['Motor turi', 'Digital Inverter'],
                ['O‘lchamlari', '85 × 60 × 55 sm'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'washer-bosch-serie4',
            name: 'Bosch Serie 4 VarioPerfect 7 kg',
            brand: 'Bosch',
            category: 'kir-yuvish',
            categoryLabel: 'Kir yuvish mashinasi',
            badge: 'EcoSilence',
            price: 5250000,
            oldPrice: 6300000,
            rating: 4.8,
            reviews: 89,
            img: 'images/washer.svg',
            shortSpec: '7 kg • SpeedPerfect • Nemis muhandisligi',
            colors: ['Oq'],
            description: 'SpeedPerfect rejimi bilan yuvish vaqtini 65% gacha qisqartiradigan ishonchli va tejamkor Bosch kir yuvish mashinasi.',
            highlights: [
                'EcoSilence Drive cho‘tkasiz uzoq umrli motor',
                'AntiVibration yon devorlar — titrashsiz ishlash',
                'VoltCheck — elektr uzilishlaridan himoya'
            ],
            specs: [
                ['Yuklash sig‘imi', '7.0 kg'],
                ['Siqish tezligi', '1200 ayl/daq'],
                ['Energiya klassi', 'A+++'],
                ['Dasturlar soni', '15 ta'],
                ['O‘lchamlari', '84.8 × 59.8 × 44.6 sm'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },

        // 3. Konditsionerlar (3)
        {
            id: 'ac-gree-inverter-12',
            name: 'Gree Bora Inverter 12 (35 m²) Konditsioner',
            brand: 'Gree',
            category: 'konditsioner',
            categoryLabel: 'Konditsioner',
            badge: 'Inverter',
            price: 4950000,
            oldPrice: 5900000,
            rating: 4.8,
            reviews: 164,
            img: 'images/ac.svg',
            shortSpec: '12 000 BTU • -20°C isitish • 35 m² gacha',
            colors: ['Klassik oq'],
            description: 'Yozning jazirama issig‘ida tez sovutadigan va qishda -20°C gacha samarali isitadigan inverter split-tizim. Past kuchlanishda ham barqaror ishlaydi.',
            highlights: [
                'Turbo sovutish va I-Feel harorat sensori',
                'Elektr energiyasini 40% gacha tejaydi',
                'Tungi sokin rejim — atigi 24 dB'
            ],
            specs: [
                ['Xizmat maydoni', '35 m² gacha (12 BTU)'],
                ['Ishlash diapazoni', '-20°C dan +50°C gacha'],
                ['Freon turi', 'R32 (ekologik)'],
                ['Shovqin darajasi', '24–38 dB'],
                ['Energiya klassi', 'A++'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'ac-artel-18',
            name: 'Artel Shahrisabz Inverter 18 (50 m²)',
            brand: 'Artel',
            category: 'konditsioner',
            categoryLabel: 'Konditsioner',
            badge: '18 BTU',
            price: 6150000,
            oldPrice: 7250000,
            rating: 4.7,
            reviews: 112,
            img: 'images/ac.svg',
            shortSpec: '18 000 BTU • 50 m² gacha • Low Voltage 145V',
            colors: ['Oq'],
            description: 'Katta mehmonxonalar va ofislar uchun quvvatli inverter konditsioner. 145V past kuchlanishda ham stabil ishlaydi.',
            highlights: [
                '4D havo oqimi — xonani bir tekis sovutadi',
                'Avtomatik tozalash va zanglamas radiator',
                'O‘zbekiston issig‘i (+52°C) uchun moslangan'
            ],
            specs: [
                ['Xizmat maydoni', '50 m² gacha (18 BTU)'],
                ['Kuchlanish diapazoni', '145V – 260V'],
                ['Freon turi', 'R410A / R32'],
                ['Shovqin darajasi', '28–42 dB'],
                ['Energiya klassi', 'A+'],
                ['Kafolat', '3 yil rasmiy servis']
            ]
        },
        {
            id: 'ac-midea-xtreme-09',
            name: 'Midea Xtreme Save Pro 09 Wi-Fi (25 m²)',
            brand: 'Midea',
            category: 'konditsioner',
            categoryLabel: 'Konditsioner',
            badge: 'Wi-Fi',
            price: 4290000,
            oldPrice: 5100000,
            rating: 4.8,
            reviews: 78,
            img: 'images/ac.svg',
            shortSpec: '9 000 BTU • iECO rejim • Telefon orqali boshqaruv',
            colors: ['Oq marvarid'],
            description: 'Yotoqxona va bolalar xonasi uchun juda tejamkor, Wi-Fi orqali masofadan boshqariladigan aqlli konditsioner.',
            highlights: [
                'iECO rejimi — tunda 8 soatda atigi 1.2 kVt sarf',
                'Dual Filtration — chang va hidlardan tozalash',
                'Uydan tashqaridan smartfon orqali yoqish'
            ],
            specs: [
                ['Xizmat maydoni', '25 m² gacha (09 BTU)'],
                ['Boshqaruv', 'Pult + MSmartHome Wi-Fi'],
                ['Freon turi', 'R32'],
                ['Shovqin darajasi', '21 dB (sokin)'],
                ['Energiya klassi', 'A+++'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },

        // 4. Televizorlar (3)
        {
            id: 'tv-hisense-qled-55',
            name: 'Hisense 55" 4K QLED Smart TV',
            brand: 'Hisense',
            category: 'televizor',
            categoryLabel: 'Televizor',
            badge: '4K QLED',
            price: 6250000,
            oldPrice: 7490000,
            rating: 4.8,
            reviews: 95,
            img: 'images/tv.svg',
            shortSpec: '55" (140 sm) • Quantum Dot • Dolby Vision',
            colors: ['Qora ramkasiz'],
            description: 'Quantum Dot texnologiyasi tufayli milliarddan ortiq jonli ranglarni aks ettiruvchi 4K QLED televizor. YouTube, Netflix va mahalliy ilovalar bir zumda ochiladi.',
            highlights: [
                'Dolby Vision HDR va Dolby Atmos ovoz tizimi',
                '120Hz Game Mode va ALLM qo‘llab-quvvatlashi',
                'Ovozli pult va Bluetooth 5.1 ulanishi'
            ],
            specs: [
                ['Ekran diagonali', '55 dyuym (140 sm)'],
                ['Ruxsat (Resolution)', '3840 × 2160 (4K UHD)'],
                ['Matritsa turi', 'QLED Quantum Dot'],
                ['Smart tizim', 'VIDAA U7 / Google Cast'],
                ['Portlar', '3× HDMI, 2× USB, Wi-Fi 5'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'tv-samsung-crystal-65',
            name: 'Samsung 65" Crystal UHD 4K Smart TV',
            brand: 'Samsung',
            category: 'televizor',
            categoryLabel: 'Televizor',
            badge: '65" 4K',
            price: 8990000,
            oldPrice: 10500000,
            rating: 4.9,
            reviews: 127,
            img: 'images/tv.svg',
            shortSpec: '65" (165 sm) • Crystal Processor 4K • AirSlim',
            colors: ['Qora Titan'],
            description: 'Katta mehmonxona uchun o‘ta yupqa AirSlim korpusli 65 dyuymli 4K televizor. PurColor va HDR10+ tasvirni kinoteatr darajasida ko‘rsatadi.',
            highlights: [
                'Crystal Processor 4K — tasvirni 4K gacha yaxshilash',
                'Q-Symphony va Object Tracking Sound Lite',
                'Tizen OS + Apple AirPlay 2 qo‘llab-quvvatlash'
            ],
            specs: [
                ['Ekran diagonali', '65 dyuym (165 sm)'],
                ['Ruxsat', '3840 × 2160 (4K UHD)'],
                ['Protsessor', 'Crystal Processor 4K'],
                ['Smart tizim', 'Tizen OS'],
                ['Portlar', '3× HDMI 2.1, 2× USB, LAN'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'tv-tcl-google-43',
            name: 'TCL 43" Google TV 4K HDR10',
            brand: 'TCL',
            category: 'televizor',
            categoryLabel: 'Televizor',
            badge: 'Google TV',
            price: 3690000,
            oldPrice: 4350000,
            rating: 4.7,
            reviews: 161,
            img: 'images/tv.svg',
            shortSpec: '43" (109 sm) • Google TV • Dolby Audio',
            colors: ['Qora'],
            description: 'Yotoqxona yoki oshxona uchun ideal 43 dyuymli Google TV. Google Assistant ovozli qidiruv va Play Market ilovalari bilan.',
            highlights: [
                'To‘liq Google TV ekotizimi va Chromecast',
                'Ramkasiz metallik dizayn',
                'Ko‘zni charchatmaydigan Micro Dimming texnologiyasi'
            ],
            specs: [
                ['Ekran diagonali', '43 dyuym (109 sm)'],
                ['Ruxsat', '3840 × 2160 (4K UHD)'],
                ['Smart tizim', 'Google TV (Android 12)'],
                ['Xotira', '2 GB RAM / 16 GB ROM'],
                ['Ovoz', '2× 10 Vt Dolby Audio'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },

        // 5. Oshxona texnikasi (6)
        {
            id: 'coffee-delonghi-magnifica',
            name: 'DeLonghi Magnifica Evo Avtomat Kofemashina',
            brand: 'DeLonghi',
            category: 'oshxona',
            categoryLabel: 'Oshxona texnikasi',
            badge: '15 Bar',
            price: 6790000,
            oldPrice: 7950000,
            rating: 4.9,
            reviews: 87,
            img: 'images/coffee.svg',
            shortSpec: '1450 Vt • 13 darajali tegirmon • LatteCrema',
            colors: ['Qora titan', 'Kumushrang'],
            description: 'Bir tugma bosish bilan yangi maydalangan donlardan espresso, amerikano va mayin ko‘pikli kapuchino tayyorlaydigan professional uy kofemashinasi.',
            highlights: [
                'LatteCrema tizimi — zich va qaymoqli sut ko‘pigi',
                '13 bosqichli po‘lat kofe tegirmoni',
                'Avtomatik tozalash va kalsiydan himoya'
            ],
            specs: [
                ['Quvvati', '1450 Vt'],
                ['Nasos bosimi', '15 Bar'],
                ['Suv idishi', '1.8 litr'],
                ['Don konteyneri', '250 g'],
                ['Ichimlik dasturlari', '7 ta avtomatik retsept'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'oven-bosch-serie6',
            name: 'Bosch Serie 6 O‘rnatiladigan Elektr Duxovka 71L',
            brand: 'Bosch',
            category: 'oshxona',
            categoryLabel: 'Oshxona texnikasi',
            badge: '3D Issiqlik',
            price: 6490000,
            oldPrice: 7600000,
            rating: 4.9,
            reviews: 68,
            img: 'images/oven.svg',
            shortSpec: '71 L • EcoClean Direct • 3D Hotair pishirish',
            colors: ['Qora shisha / Inox'],
            description: 'Bir vaqtning o‘zida 3 ta patnisda taom va shirinliklarni bir tekis pishiruvchi 71 litrli o‘rnatiladigan elektr duxovka.',
            highlights: [
                'EcoClean Direct — yog‘ni o‘zi parchalovchi orqa devor',
                '10 ta avtomatik AutoPilot dasturi',
                'SoftClose yumshoq yopiluvchi eshik'
            ],
            specs: [
                ['Ichki hajmi', '71 litr'],
                ['Harorat diapazoni', '30°C – 275°C'],
                ['Quvvat sarfi', '3400 Vt (A klass)'],
                ['Pishirish rejimlari', '8 ta (Gril + Konveksiya)'],
                ['O‘lchamlari', '59.5 × 59.4 × 54.8 sm'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'hob-electrolux-induction',
            name: 'Electrolux SenseBoil Induksion Plita (4 zona)',
            brand: 'Electrolux',
            category: 'oshxona',
            categoryLabel: 'Oshxona texnikasi',
            badge: '7200 Vt',
            price: 4390000,
            oldPrice: 5250000,
            rating: 4.8,
            reviews: 54,
            img: 'images/hob.svg',
            shortSpec: '4 zona • PowerBoost • Qaynab toshishdan himoya',
            colors: ['Qora shisha-keramika'],
            description: 'Suv qaynaganda quvvatni avtomatik pasaytirib toshib ketishining oldini oluvchi aqlli induksion pishirish paneli.',
            highlights: [
                'PowerBoost — suvni 90 soniyada qaynatish',
                'Hob2Hood — havo tortgichni avtomatik yoqish',
                'Bolalardan qulflash va qoldiq issiqlik indikatori'
            ],
            specs: [
                ['Konforkalar soni', '4 ta induksion zona'],
                ['Umumiy quvvati', '7200 Vt'],
                ['Boshqaruv', 'Sensorli DirectAccess slayder'],
                ['Sirt materiali', 'Schott Ceran shisha-keramika'],
                ['O‘lchami', '59 × 52 sm'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'microwave-lg-neochef',
            name: 'LG NeoChef 25L Smart Inverter Mikroto‘lqinli pech',
            brand: 'LG',
            category: 'oshxona',
            categoryLabel: 'Oshxona texnikasi',
            badge: '1000 Vt',
            price: 1690000,
            oldPrice: 2050000,
            rating: 4.8,
            reviews: 129,
            img: 'images/microwave.svg',
            shortSpec: '25 L • Smart Inverter • EasyClean qoplama',
            colors: ['Qora shisha'],
            description: 'Smart Inverter texnologiyasi taomni chetlarini quritmasdan, bir tekis isitadi va muzdan tushiradi. Ichki EasyClean qoplamasi yog‘dan oson tozalanadi.',
            highlights: [
                'Bir tekis isitish va tez muzdan tushirish',
                'Bakteriyaga qarshi EasyClean ichki qoplama',
                'Sensorli boshqaruv va LED yoritish'
            ],
            specs: [
                ['Ichki hajmi', '25 litr'],
                ['Mikroto‘lqin quvvati', '1000 Vt (Smart Inverter)'],
                ['Boshqaruv turi', 'Sensorli LED panel'],
                ['Aylanuvchi lagan', '292 mm shisha'],
                ['O‘lchamlari', '47.6 × 27.2 × 36.8 sm'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'airfryer-philips-xxl',
            name: 'Philips Airfryer XXL Digital 7.2 L',
            brand: 'Philips',
            category: 'oshxona',
            categoryLabel: 'Oshxona texnikasi',
            badge: '2000 Vt',
            price: 2450000,
            oldPrice: 2990000,
            rating: 4.9,
            reviews: 176,
            img: 'images/airfryer.svg',
            shortSpec: '7.2 L • Rapid Air • 90% kamroq yog‘',
            colors: ['Qora / Mis'],
            description: 'Issiq havo aylanishi yordamida kartoshka fri, tovuq va pishiriqlarni deyarli yog‘siz, qarsildoq qilib pishiradigan katta hajmli aerogril.',
            highlights: [
                '7 ta avtomatik pishirish dasturi',
                'Idish yuvish mashinasida yuviladigan savat',
                'Issiqlikni 30 daqiqa ushlab turish rejimi'
            ],
            specs: [
                ['Savat hajmi', '7.2 litr (1.4 kg)'],
                ['Quvvati', '2000 Vt'],
                ['Harorat oralig‘i', '40°C – 200°C'],
                ['Taymer', '60 daqiqa + avtomatik o‘chish'],
                ['Boshqaruv', 'Sensorli raqamli ekran'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'blender-bosch-vitapower',
            name: 'Bosch VitaPower 1200W Statsionar Blender',
            brand: 'Bosch',
            category: 'oshxona',
            categoryLabel: 'Oshxona texnikasi',
            badge: '1200 Vt',
            price: 1190000,
            oldPrice: 1490000,
            rating: 4.7,
            reviews: 92,
            img: 'images/blender.svg',
            shortSpec: '1200 Vt • 1.5 L ThermoSafe shisha • 30 000 ayl/daq',
            colors: ['Qora metallik'],
            description: 'Muz, yong‘oq va qattiq sabzavotlarni soniyalar ichida maydalaydigan 1200 Vt quvvatli va issiqqa chidamli ThermoSafe shisha idishli blender.',
            highlights: [
                'ProEdge zanglamas po‘lat pichoqlar (Germaniya)',
                'Issiq sho‘rva va muzli smuzi uchun ThermoSafe shisha',
                'Pulse rejimi va qopqoq xavfsizlik qulfi'
            ],
            specs: [
                ['Motor quvvati', '1200 Vt (30 000 ayl/daq)'],
                ['Idish hajmi', '1.5 litr ThermoSafe shisha'],
                ['Tezlik rejimlari', '2 tezlik + Pulse'],
                ['Korpus materiali', 'Metall + mustahkam plastik'],
                ['Kabel uzunligi', '1.0 m'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'kettle-tefal-digital',
            name: 'Tefal Smart Display Elektr Choynak 1.7 L',
            brand: 'Tefal',
            category: 'oshxona',
            categoryLabel: 'Oshxona texnikasi',
            badge: 'Digital',
            price: 590000,
            oldPrice: 750000,
            rating: 4.8,
            reviews: 204,
            img: 'images/kettle.svg',
            shortSpec: '1.7 L • 5 harorat rejimi • Ikki qavatli korpus',
            colors: ['Qora mat', 'Kumushrang'],
            description: 'Haroratni korpusning o‘zida raqamli ko‘rsatadigan ikki devorli elektr choynak. Tashqi qismi qizib ketmaydi, ichki kolba esa yaxlit zanglamas po‘latdan.',
            highlights: [
                '5 ta harorat tanlovi: 40°, 70°, 80°, 90°, 100°C',
                '30 daqiqa davomida issiq saqlash (Keep Warm)',
                'Kuyishdan himoyalovchi Safe-Touch ikki qavat'
            ],
            specs: [
                ['Hajmi', '1.7 litr'],
                ['Quvvati', '2200 Vt'],
                ['Ichki material', '304 zanglamas po‘lat'],
                ['Taglik aylanishi', '360° simsiz'],
                ['Avto-o‘chish', 'Suvsiz yoqilishdan himoya'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },

        // 6. Changyutgichlar (3)
        {
            id: 'vacuum-roborock-s8',
            name: 'Roborock S8 LiDAR Robot Changyutgich',
            brand: 'Roborock',
            category: 'changyutgich',
            categoryLabel: 'Changyutgich',
            badge: '6000 Pa',
            price: 5390000,
            oldPrice: 6600000,
            rating: 4.9,
            reviews: 211,
            img: 'images/vacuum.svg',
            shortSpec: '6000 Pa • LiDAR 3D xarita • Nam tozalash',
            colors: ['Mat qora', 'Oq'],
            description: 'Kuchli 6000 Pa so‘rish quvvati va ikkita rezina cho‘tkali aqlli robot changyutgich. Polni bir vaqtning o‘zida ham supuradi, ham tebranuvchi mato bilan artadi.',
            highlights: [
                'PreciSense LiDAR — uyni aniq 3D xaritalash',
                'Gilamga chiqqanda shvabrani avtomatik ko‘taradi',
                'Bir quvvatda 180 daqiqa (300 m² gacha) ishlaydi'
            ],
            specs: [
                ['So‘rish quvvati', '6000 Pa HyperForce'],
                ['Batareya', '5200 mAh (180 daq)'],
                ['Navigatsiya', 'LiDAR + 3D to‘siq aniqlash'],
                ['Chang / Suv idishi', '400 ml / 300 ml'],
                ['Boshqaruv', 'Roborock ilovasi (Wi-Fi)'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'vacuum-dyson-v12',
            name: 'Dyson V12 Detect Slim Simsiz Changyutgich',
            brand: 'Dyson',
            category: 'changyutgich',
            categoryLabel: 'Changyutgich',
            badge: 'Lazer',
            price: 7490000,
            oldPrice: 8790000,
            rating: 4.9,
            reviews: 96,
            img: 'images/stick-vacuum.svg',
            shortSpec: '150 AW • Lazer yoritkich • 60 daqiqa batareya',
            colors: ['Oltin / Teal'],
            description: 'Poldagi ko‘rinmas mayda changlarni yashil lazer bilan yoritib ko‘rsatuvchi, yengil va o‘ta kuchli simsiz Dyson changyutgichi.',
            highlights: [
                'Fluffy Optic lazerli cho‘tka — yashirin changni ko‘rsatadi',
                'LCD ekranda chang hajmi va qolgan vaqt',
                'HEPA filtratsiyasi — 99.99% tozalik'
            ],
            specs: [
                ['So‘rish quvvati', '150 AW (125 000 ayl/daq)'],
                ['Ishlash vaqti', '60 daqiqagacha'],
                ['Og‘irligi', '2.2 kg (juda yengil)'],
                ['Chang idishi', '0.35 litr'],
                ['Nasatkalar', '6 ta maxsus cho‘tka'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'vacuum-samsung-jet75',
            name: 'Samsung Jet 75 Turbo Simsiz Changyutgich',
            brand: 'Samsung',
            category: 'changyutgich',
            categoryLabel: 'Changyutgich',
            badge: '200 AW',
            price: 3890000,
            oldPrice: 4650000,
            rating: 4.8,
            reviews: 108,
            img: 'images/stick-vacuum.svg',
            shortSpec: '200 AW • Jet Cyclone • Yuviladigan konteyner',
            colors: ['Teal / Kumush'],
            description: '200 Vt aerodinamik so‘rish kuchiga ega, yechib olinadigan akkumulyatorli qulay simsiz changyutgich.',
            highlights: [
                '27 ta havo teshikli Jet Cyclone tizimi',
                '5 qavatli HEPA filtrlash',
                'Devor zaryadlash stansiyasi to‘plamda'
            ],
            specs: [
                ['So‘rish quvvati', '200 AW (550 Vt motor)'],
                ['Ishlash vaqti', '60 daqiqa'],
                ['Chang idishi', '0.8 litr (yuviladi)'],
                ['Shovqin darajasi', '86 dB'],
                ['Og‘irligi', '2.6 kg'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },

        // 7. Iqlim nazorati (3)
        {
            id: 'purifier-xiaomi-pro',
            name: 'Xiaomi Smart Air Purifier 4 Pro Havo tozalagich',
            brand: 'Xiaomi',
            category: 'iqlim',
            categoryLabel: 'Iqlim nazorati',
            badge: 'HEPA H13',
            price: 2390000,
            oldPrice: 2850000,
            rating: 4.8,
            reviews: 154,
            img: 'images/purifier.svg',
            shortSpec: '60 m² gacha • PM2.5 sensor • OLED ekran',
            colors: ['Oq minimalist'],
            description: 'Havodagi chang, gulchang, tutun va PM2.5 mayda zarrachalarining 99.97% ini ushlab qoluvchi 360° HEPA filtri va ionizatorli aqlli havo tozalagich.',
            highlights: [
                '500 m³/soat unumdorlik — 60 m² xona uchun',
                'OLED ekranda real vaqtdagi havo sifati ko‘rsatkichi',
                'Mi Home ilovasi va ovozli boshqaruv'
            ],
            specs: [
                ['Xizmat maydoni', '35–60 m²'],
                ['Filtr turi', '3-qavatli True HEPA'],
                ['CADR (tozalash tezligi)', '500 m³/soat'],
                ['Shovqin darajasi', '33.7 dB (tungi rejim)'],
                ['Quvvat sarfi', '50 Vt'],
                ['Kafolat', '1 yil rasmiy kafolat']
            ]
        },
        {
            id: 'humidifier-philips-nanocloud',
            name: 'Philips NanoCloud 3000 Aqlli Havo Namlagich',
            brand: 'Philips',
            category: 'iqlim',
            categoryLabel: 'Iqlim nazorati',
            badge: 'NanoCloud',
            price: 1790000,
            oldPrice: 2150000,
            rating: 4.8,
            reviews: 83,
            img: 'images/humidifier.svg',
            shortSpec: '45 m² gacha • Oq iz qoldirmaydi • Gigiyenik',
            colors: ['Oq / Kumush'],
            description: 'Mebellarda oq dog‘ qoldirmaydigan va oddiy namlagichlarga qaraganda 99% kamroq bakteriya tarqatuvchi tabiiy bug‘lanishli havo namlagich.',
            highlights: [
                'Avtomatik namlikni ushlab turish (40%, 50%, 60%)',
                'Suv tugaganda o‘zi xavfsiz o‘chadi',
                'Bolalar xonasi uchun sokin tungi rejim'
            ],
            specs: [
                ['Xizmat maydoni', '45 m² gacha'],
                ['Suv baki', '3.0 litr (20 soatgacha)'],
                ['Namlash tezligi', '300 ml/soat'],
                ['Shovqin darajasi', '26 dB'],
                ['Quvvati', '25 Vt'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },
        {
            id: 'heater-delonghi-convector',
            name: 'DeLonghi Slim Style Konvektor Isitgich 2000W',
            brand: 'DeLonghi',
            category: 'iqlim',
            categoryLabel: 'Iqlim nazorati',
            badge: '2000 Vt',
            price: 1450000,
            oldPrice: 1750000,
            rating: 4.7,
            reviews: 67,
            img: 'images/heater.svg',
            shortSpec: '2000 Vt • Raqamli termostat • Kislorodni yoqmaydi',
            colors: ['Mat qora'],
            description: 'Xonani shovqinsiz va tez isituvchi, ag‘darilishdan himoyalangan zamonaviy slim-konvektor isitgich.',
            highlights: [
                'Eco Plus rejimi — elektrni avtomatik tejash',
                '24 soatlik taymer va raqamli ekran',
                'Devor va polga o‘rnatish imkoniyati'
            ],
            specs: [
                ['Isitish maydoni', '25–30 m² gacha'],
                ['Quvvat rejimlari', '800 / 1200 / 2000 Vt'],
                ['Termostat', 'Raqamli (5°C – 32°C)'],
                ['Xavfsizlik', 'Qizib ketish + ag‘darilish sensori'],
                ['Qalinligi', 'Atigi 7.5 sm (Slim)'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        },

        // 8. Idish yuvish (3)
        {
            id: 'dishwasher-bosch-14',
            name: 'Bosch Serie 6 Idish yuvish mashinasi (14 to‘plam)',
            brand: 'Bosch',
            category: 'idish-yuvish',
            categoryLabel: 'Idish yuvish mashinasi',
            badge: 'A++',
            price: 7650000,
            oldPrice: 8900000,
            rating: 4.9,
            reviews: 73,
            img: 'images/dishwasher.svg',
            shortSpec: '14 to‘plam • 9.5 L suv • Zeolith quritish',
            colors: ['Zanglamas po‘lat', 'Oq'],
            description: 'Bir siklda atigi 9.5 litr suv sarflab, 14 kishilik idish-tovoqlarni yaltiroq tozalaydigan nemis sifatidagi idish yuvish mashinasi.',
            highlights: [
                'EcoSilence Drive cho‘tkasiz sokin motor (42 dB)',
                'AquaStop — suv toshishidan 100% himoya',
                'VarioDrawer — qoshiq-vilkalar uchun 3-qavat'
            ],
            specs: [
                ['Sig‘imi', '14 ta idish to‘plami'],
                ['Suv sarfi', '9.5 litr (Eco rejim)'],
                ['Dasturlar soni', '6 ta asosiy + 4 qo‘shimcha'],
                ['Shovqin darajasi', '42 dB'],
                ['O‘lchamlari (B×E×Ch)', '84.5 × 60 × 60 sm'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'dishwasher-samsung-13',
            name: 'Samsung WaterWall 13 to‘plam Idish yuvish',
            brand: 'Samsung',
            category: 'idish-yuvish',
            categoryLabel: 'Idish yuvish mashinasi',
            badge: 'AutoOpen',
            price: 6390000,
            oldPrice: 7450000,
            rating: 4.8,
            reviews: 59,
            img: 'images/dishwasher.svg',
            shortSpec: '13 to‘plam • Avto-eshik ochish • 60 daq Express',
            colors: ['Kumushrang Inox'],
            description: 'Yuvish tugagach eshikni o‘zi 10 sm ochib, idishlarni bug‘siz va dog‘siz quritadigan aqlli Samsung idish yuvish mashinasi.',
            highlights: [
                'AutoOpen — tabiiy va tezkor quritish',
                'Half Load — kam idishda suv va elektrni tejash',
                '70°C gigiyenik chayish rejimi'
            ],
            specs: [
                ['Sig‘imi', '13 ta idish to‘plami'],
                ['Suv sarfi', '10.5 litr'],
                ['Dasturlar soni', '7 ta'],
                ['Shovqin darajasi', '44 dB'],
                ['O‘lchamlari', '84.5 × 59.8 × 60 sm'],
                ['Kafolat', '3 yil rasmiy kafolat']
            ]
        },
        {
            id: 'dishwasher-beko-10',
            name: 'Beko Slimline 45 sm Idish yuvish (10 to‘plam)',
            brand: 'Beko',
            category: 'idish-yuvish',
            categoryLabel: 'Idish yuvish mashinasi',
            badge: 'Slim 45sm',
            price: 4590000,
            oldPrice: 5390000,
            rating: 4.7,
            reviews: 91,
            img: 'images/dishwasher.svg',
            shortSpec: '10 to‘plam • Kichik oshxonalar uchun 45 sm • Quick&Shine',
            colors: ['Oq', 'Kumushrang'],
            description: 'Ixcham oshxonalarga bemalol sig‘adigan 45 sm enlikdagi, atigi 58 daqiqada idishlarni yuvib quritadigan Beko modeli.',
            highlights: [
                'Quick&Shine — to‘liq yukni 58 daqiqada tozalash',
                '3 darajali sozlanuvchi yuqori savat',
                'Suv sizib chiqishidan WaterSafe himoyasi'
            ],
            specs: [
                ['Sig‘imi', '10 ta idish to‘plami'],
                ['Kengligi', '44.8 sm (Ixcham)'],
                ['Suv sarfi', '9.5 litr'],
                ['Shovqin darajasi', '46 dB'],
                ['Energiya klassi', 'A++'],
                ['Kafolat', '2 yil rasmiy kafolat']
            ]
        }
    ];

    const PROMO_CODES = {
        TEXNO10: 0.10,
        UY2026: 0.07
    };

    // ---------- Yordamchi funksiyalar ----------
    const money = (n) => Number(n || 0).toLocaleString('uz-UZ').replace(/,/g, ' ') + " so'm";

    function resolveAsset(path) {
        if (!path) return '';
        if (path.startsWith('http') || path.startsWith('data:')) return path;
        return BASE === '.' ? path : `${BASE}/${path}`;
    }

    function pageUrl(route) {
        const isFile = window.location.protocol === 'file:';
        if (isFile) {
            if (route === 'home') return `${BASE}/index.html`;
            if (route === 'savat') return `${BASE}/savat/index.html`;
            if (route === 'buyurtma') return `${BASE}/buyurtma/index.html`;
            return `${BASE}/index.html`;
        }
        if (route === 'home') return BASE === '.' ? './' : '../';
        if (route === 'savat') return BASE === '.' ? 'savat/' : '../savat/';
        if (route === 'buyurtma') return BASE === '.' ? 'buyurtma/' : '../buyurtma/';
        return './';
    }

    function safeGet(key, fallback) {
        try {
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : fallback;
        } catch {
            return fallback;
        }
    }

    function safeSet(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            // Ignored
        }
    }

    let cart = Array.isArray(safeGet(CART_KEY, [])) ? safeGet(CART_KEY, []) : [];
    const favs = new Set(Array.isArray(safeGet(FAV_KEY, [])) ? safeGet(FAV_KEY, []) : []);
    let recentIds = Array.isArray(safeGet(RECENT_KEY, [])) ? safeGet(RECENT_KEY, []) : [];
    const compareIds = new Set();

    function saveCart(nextCart) {
        cart = nextCart;
        safeSet(CART_KEY, cart);
        updateCartBadges();
    }

    function saveFavs() {
        safeSet(FAV_KEY, [...favs]);
        updateFavCountUI();
    }

    function getActivePromo() {
        const code = safeGet(PROMO_KEY, '');
        if (code && PROMO_CODES[code]) return { code, rate: PROMO_CODES[code] };
        return null;
    }

    function setActivePromo(code) {
        safeSet(PROMO_KEY, code || '');
    }

    function showToast(text) {
        const toast = document.getElementById('toast');
        if (!toast) return;
        toast.textContent = text;
        toast.classList.add('is-visible');
        clearTimeout(showToast.timer);
        showToast.timer = setTimeout(() => toast.classList.remove('is-visible'), 2200);
    }

    function updateCartBadges() {
        const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
        const totalSum = cart.reduce((sum, item) => sum + item.qty * item.price, 0);
        const cartCountEl = document.getElementById('cartCount');
        const drawerCountEl = document.getElementById('drawerCount');
        const cartTotalEl = document.getElementById('cartTotal');

        if (cartCountEl) cartCountEl.textContent = totalCount;
        if (drawerCountEl) drawerCountEl.textContent = `(${totalCount})`;
        if (cartTotalEl) cartTotalEl.textContent = money(totalSum);
    }

    function updateFavCountUI() {
        const favCountEl = document.getElementById('favCount');
        if (favCountEl) favCountEl.textContent = favs.size;
    }

    function addToCart(productId, variant, qty = 1) {
        const product = PRODUCTS.find((p) => p.id === productId);
        if (!product) return;
        const chosenVariant = variant || product.colors[0] || 'Standart';
        const existing = cart.find((item) => item.id === product.id && item.variant === chosenVariant);
        if (existing) {
            existing.qty += qty;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                img: product.img,
                variant: chosenVariant,
                qty
            });
        }
        saveCart(cart);
        renderCartDrawer();
        showToast(`✅ ${product.name} savatga qo'shildi`);
    }

    // ---------- RGB Kuler Svet Rejimi ----------
    function initRgbTheme() {
        const stored = safeGet(RGB_KEY, true);
        let isRgbOn = stored !== false;
        const btn = document.getElementById('rgbToggleBtn');

        function applyRgb() {
            document.body.classList.toggle('rgb-on', isRgbOn);
            if (btn) {
                btn.setAttribute('aria-pressed', String(isRgbOn));
                const label = btn.querySelector('span:last-child');
                if (label) label.textContent = isRgbOn ? 'RGB Svet: ON' : 'RGB Svet: OFF';
            }
        }

        applyRgb();
        if (btn) {
            btn.addEventListener('click', () => {
                isRgbOn = !isRgbOn;
                safeSet(RGB_KEY, isRgbOn);
                applyRgb();
                showToast(isRgbOn ? '🌈 Yorqin RGB Kuler sveti yoqildi!' : '🌙 Sokin rejim yoqildi');
            });
        }
    }

    // ---------- Savat yon paneli (Drawer) ----------
    function renderCartDrawer() {
        const list = document.getElementById('cartList');
        if (!list) return;
        updateCartBadges();
        if (!cart.length) {
            list.innerHTML = `<p class="cart-empty">Savatingiz hozircha bo‘sh. Katalogdan texnika tanlang 😊</p>`;
            return;
        }
        list.innerHTML = cart
            .map(
                (item, idx) => `
            <div class="cart-item">
                <div class="cart-item__left">
                    <img class="cart-item__thumb" src="${resolveAsset(item.img)}" alt="${item.name}">
                    <div class="cart-item__info">
                        <strong>${item.name}</strong>
                        <span class="cart-item__variant">${item.variant}</span>
                        <span class="cart-item__price">${money(item.price)}</span>
                    </div>
                </div>
                <div class="cart-item__qty">
                    <button type="button" data-drawer-minus="${idx}" aria-label="Kamaytirish">−</button>
                    <span>${item.qty}</span>
                    <button type="button" data-drawer-plus="${idx}" aria-label="Oshirish">+</button>
                </div>
            </div>`
            )
            .join('');
    }

    function initCommonShell() {
        initRgbTheme();
        updateCartBadges();
        updateFavCountUI();
        renderCartDrawer();

        const menuBtn = document.getElementById('menuBtn');
        const nav = document.getElementById('nav');
        if (menuBtn && nav) {
            menuBtn.addEventListener('click', () => nav.classList.toggle('is-open'));
            nav.querySelectorAll('a').forEach((a) =>
                a.addEventListener('click', () => nav.classList.remove('is-open'))
            );
        }

        const drawer = document.getElementById('cartDrawer');
        const overlay = document.getElementById('overlay');
        const cartBtn = document.getElementById('cartBtn');
        const closeCartBtn = document.getElementById('closeCart');
        const cartList = document.getElementById('cartList');
        const drawerCheckoutBtn = document.getElementById('drawerCheckoutBtn');
        const drawerCartLink = document.getElementById('drawerCartLink');

        function openCart() {
            if (!drawer || !overlay) return;
            renderCartDrawer();
            drawer.classList.add('is-open');
            overlay.classList.add('is-visible');
        }

        function closeCart() {
            if (!drawer || !overlay) return;
            drawer.classList.remove('is-open');
            overlay.classList.remove('is-visible');
        }

        if (cartBtn) cartBtn.addEventListener('click', openCart);
        if (closeCartBtn) closeCartBtn.addEventListener('click', closeCart);
        if (overlay) overlay.addEventListener('click', closeCart);

        if (cartList) {
            cartList.addEventListener('click', (e) => {
                const plus = e.target.closest('[data-drawer-plus]');
                const minus = e.target.closest('[data-drawer-minus]');
                if (plus) {
                    const i = Number(plus.dataset.drawerPlus);
                    if (cart[i]) {
                        cart[i].qty += 1;
                        saveCart(cart);
                        renderCartDrawer();
                    }
                }
                if (minus) {
                    const i = Number(minus.dataset.drawerMinus);
                    if (cart[i]) {
                        cart[i].qty -= 1;
                        if (cart[i].qty <= 0) cart.splice(i, 1);
                        saveCart(cart);
                        renderCartDrawer();
                    }
                }
            });
        }

        if (drawerCartLink) drawerCartLink.setAttribute('href', pageUrl('savat'));
        if (drawerCheckoutBtn) {
            drawerCheckoutBtn.addEventListener('click', () => {
                window.location.href = pageUrl('buyurtma');
            });
        }

        document.querySelectorAll('[data-route]').forEach((el) => {
            const route = el.dataset.route;
            const hash = el.dataset.hash ? `#${el.dataset.hash}` : '';
            el.setAttribute('href', pageUrl(route) + hash);
        });
    }

    // ---------- Bosh sahifa: Katalog, Taqqoslash, Flash Timer, Modal ----------
    function initHomePage() {
        const categoryGrid = document.getElementById('categoryGrid');
        const productGrid = document.getElementById('productGrid');
        const filtersEl = document.getElementById('filters');
        const searchInput = document.getElementById('searchInput');
        const sortSelect = document.getElementById('sortSelect');
        const resultsCountEl = document.getElementById('resultsCount');
        const quickTagsEl = document.getElementById('quickTags');
        const noResults = document.getElementById('noResults');
        const favToggleBtn = document.getElementById('favToggleBtn');

        // Hero Spotlight karuseli & Flash taymer
        const flashTimerEl = document.getElementById('flashTimer');
        const heroSpotlight = document.getElementById('heroSpotlight');
        const spotlightImg = document.getElementById('spotlightImg');
        const spotlightTag = document.getElementById('spotlightTag');
        const spotlightTitle = document.getElementById('spotlightTitle');
        const spotlightPrice = document.getElementById('spotlightPrice');
        const spotlightPrev = document.getElementById('spotlightPrev');
        const spotlightNext = document.getElementById('spotlightNext');

        // Yaqinda ko'rilganlar
        const recentSection = document.getElementById('recentSection');
        const recentStrip = document.getElementById('recentStrip');

        // Taqqoslash elementlari
        const compareBar = document.getElementById('compareBar');
        const compareBarText = document.getElementById('compareBarText');
        const compareOpenBtn = document.getElementById('compareOpenBtn');
        const compareClearBtn = document.getElementById('compareClearBtn');
        const compareModalBackdrop = document.getElementById('compareModalBackdrop');
        const compareCloseBtn = document.getElementById('compareCloseBtn');
        const compareTableWrap = document.getElementById('compareTableWrap');

        // Mahsulot ma'lumot modali
        const modalBackdrop = document.getElementById('productModalBackdrop');
        const modalCloseBtn = document.getElementById('modalCloseBtn');
        const modalImg = document.getElementById('modalImg');
        const modalSale = document.getElementById('modalSale');
        const modalEnergy = document.getElementById('modalEnergy');
        const modalBrand = document.getElementById('modalBrand');
        const modalCategory = document.getElementById('modalCategory');
        const modalTitle = document.getElementById('modalTitle');
        const modalRating = document.getElementById('modalRating');
        const modalPrice = document.getElementById('modalPrice');
        const modalOldPrice = document.getElementById('modalOldPrice');
        const modalSave = document.getElementById('modalSave');
        const modalInstallment = document.getElementById('modalInstallment');
        const installmentPillsEl = document.getElementById('installmentPills');
        const modalDesc = document.getElementById('modalDesc');
        const modalHighlights = document.getElementById('modalHighlights');
        const modalVariants = document.getElementById('modalVariants');
        const modalSpecs = document.getElementById('modalSpecs');
        const modalQtyValue = document.getElementById('modalQtyValue');
        const modalQtyMinus = document.getElementById('modalQtyMinus');
        const modalQtyPlus = document.getElementById('modalQtyPlus');
        const modalAddBtn = document.getElementById('modalAddBtn');
        const modalFavBtn = document.getElementById('modalFavBtn');

        let activeCategory = 'all';
        let onlyFavs = false;
        let currentModalProduct = null;
        let modalQty = 1;
        let modalMonths = 12;
        let selectedVariant = '';

        // 1. Jonli Flash Chegirma Taymeri
        if (flashTimerEl) {
            let secsLeft = 5 * 3600 + 42 * 60 + 19;
            const tick = () => {
                const h = String(Math.floor(secsLeft / 3600)).padStart(2, '0');
                const m = String(Math.floor((secsLeft % 3600) / 60)).padStart(2, '0');
                const s = String(secsLeft % 60).padStart(2, '0');
                flashTimerEl.textContent = `${h}:${m}:${s}`;
                secsLeft = secsLeft > 0 ? secsLeft - 1 : 5 * 3600;
            };
            tick();
            setInterval(tick, 1000);
        }

        // 2. Hero Spotlight Karuseli (3 ta kun taklifi)
        const spotlightIds = ['pc-gta6-titan-5090', 'ps5-pro-2tb', 'fridge-samsung-nofrost'];
        let spotlightIdx = 0;

        function renderSpotlight() {
            const p = PRODUCTS.find((x) => x.id === spotlightIds[spotlightIdx]);
            if (!p || !heroSpotlight) return;
            heroSpotlight.dataset.productId = p.id;
            const sale = getDiscountPercent(p);
            if (spotlightImg) {
                spotlightImg.src = resolveAsset(p.img);
                spotlightImg.alt = p.name;
            }
            if (spotlightTag) spotlightTag.textContent = `Kun taklifi • -${sale}%`;
            if (spotlightTitle) spotlightTitle.textContent = p.name;
            if (spotlightPrice) spotlightPrice.textContent = money(p.price);
        }

        if (spotlightPrev) {
            spotlightPrev.addEventListener('click', (e) => {
                e.stopPropagation();
                spotlightIdx = (spotlightIdx - 1 + spotlightIds.length) % spotlightIds.length;
                renderSpotlight();
            });
        }
        if (spotlightNext) {
            spotlightNext.addEventListener('click', (e) => {
                e.stopPropagation();
                spotlightIdx = (spotlightIdx + 1) % spotlightIds.length;
                renderSpotlight();
            });
        }
        renderSpotlight();

        // 3. Kategoriyalarni chizish
        if (categoryGrid) {
            categoryGrid.innerHTML = CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.category === cat.id).length;
                return `
                    <a class="category-card" href="#products" data-cat-filter="${cat.id}">
                        <span class="category-card__img">
                            <img src="${resolveAsset(cat.img)}" alt="${cat.title}">
                        </span>
                        <span class="category-card__info">
                            <span class="category-card__title">${cat.title}</span>
                            <span class="category-card__count">${count} ta model →</span>
                        </span>
                    </a>`;
            }).join('');

            categoryGrid.addEventListener('click', (e) => {
                const card = e.target.closest('[data-cat-filter]');
                if (!card) return;
                activeCategory = card.dataset.catFilter;
                onlyFavs = false;
                if (favToggleBtn) favToggleBtn.classList.remove('is-active');
                syncFilterButtons();
                renderProducts();
            });
        }

        function syncFilterButtons() {
            if (!filtersEl) return;
            filtersEl.querySelectorAll('.filter').forEach((btn) => {
                btn.classList.toggle('is-active', btn.dataset.filter === activeCategory);
            });
        }

        function getDiscountPercent(p) {
            return Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100);
        }

        function getFilteredProducts() {
            const q = searchInput ? searchInput.value.trim().toLowerCase() : '';
            const sortBy = sortSelect ? sortSelect.value : 'default';

            let list = PRODUCTS.filter((p) => {
                const matchCat = activeCategory === 'all' || p.category === activeCategory;
                const matchFav = !onlyFavs || favs.has(p.id);
                const matchQuery =
                    !q ||
                    p.name.toLowerCase().includes(q) ||
                    p.brand.toLowerCase().includes(q) ||
                    p.categoryLabel.toLowerCase().includes(q) ||
                    p.shortSpec.toLowerCase().includes(q);
                return matchCat && matchFav && matchQuery;
            });

            if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
            if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
            if (sortBy === 'discount') list = [...list].sort((a, b) => getDiscountPercent(b) - getDiscountPercent(a));

            return list;
        }

        function renderProducts() {
            if (!productGrid) return;
            const list = getFilteredProducts();
            if (noResults) noResults.hidden = list.length > 0;
            if (resultsCountEl) resultsCountEl.textContent = `${list.length} ta mahsulot`;

            productGrid.innerHTML = list
                .map((p) => {
                    const sale = getDiscountPercent(p);
                    const monthly = Math.round(p.price / 12);
                    const isLiked = favs.has(p.id);
                    const isCompared = compareIds.has(p.id);
                    return `
                    <article class="product" data-product-id="${p.id}" tabindex="0" aria-label="${p.name} — ma'lumot olish">
                        <div class="product__media">
                            <img src="${resolveAsset(p.img)}" alt="${p.name}" loading="lazy">
                            <div class="product__badges">
                                <span class="product__sale">-${sale}%</span>
                                <span class="product__energy">${p.badge}</span>
                            </div>
                            <div class="product__media-actions">
                                <button type="button" class="product__like ${isLiked ? 'is-liked' : ''}" data-like-id="${p.id}" aria-label="Sevimlilarga qo'shish">
                                    ${isLiked ? '♥' : '♡'}
                                </button>
                                <button type="button" class="product__compare ${isCompared ? 'is-compared' : ''}" data-compare-id="${p.id}" title="Taqqoslashga qo'shish" aria-label="Taqqoslash">
                                    ⚖
                                </button>
                            </div>
                        </div>
                        <div class="product__body">
                            <span class="product__brand">${p.brand} • ${p.categoryLabel}</span>
                            <h3>${p.name}</h3>
                            <p class="product__spec-mini">${p.shortSpec}</p>
                            <div class="product__rating">★★★★★ <span>${p.rating} (${p.reviews} baho)</span></div>
                            <div class="product__price">
                                <strong>${money(p.price)}</strong>
                                <del>${money(p.oldPrice)}</del>
                            </div>
                            <span class="product__monthly">0% bo‘lib to‘lash: ${money(monthly)}/oy</span>
                            <div class="product__actions">
                                <button type="button" class="info-btn" data-info-id="${p.id}">Ma'lumot</button>
                                <button type="button" class="add-btn" data-add-id="${p.id}">+ Savatga</button>
                            </div>
                        </div>
                    </article>`;
                })
                .join('');
        }

        // 4. Yaqinda ko'rilganlar tasmasi
        function pushRecent(productId) {
            recentIds = [productId, ...recentIds.filter((id) => id !== productId)].slice(0, 4);
            safeSet(RECENT_KEY, recentIds);
            renderRecent();
        }

        function renderRecent() {
            if (!recentSection || !recentStrip) return;
            const items = recentIds.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
            recentSection.hidden = items.length === 0;
            recentStrip.innerHTML = items
                .map(
                    (p) => `
                <div class="recent-card" data-recent-id="${p.id}" role="button" tabindex="0">
                    <img src="${resolveAsset(p.img)}" alt="${p.name}">
                    <div>
                        <strong>${p.name}</strong>
                        <span>${money(p.price)}</span>
                    </div>
                </div>`
                )
                .join('');
        }

        if (recentStrip) {
            recentStrip.addEventListener('click', (e) => {
                const card = e.target.closest('[data-recent-id]');
                if (card) openProductModal(card.dataset.recentId);
            });
        }
        renderRecent();

        // 5. Muddatli to'lov kalkulyatori
        function updateInstallmentText() {
            if (!currentModalProduct || !modalInstallment) return;
            const factor = modalMonths === 24 ? 1.12 : 1; // 3, 6, 12 oylar 0% foizsiz
            const perMonth = Math.round((currentModalProduct.price * factor) / modalMonths);
            const rateLabel = modalMonths <= 12 ? '0% foizsiz' : 'yillik ustama bilan';
            modalInstallment.textContent = `${modalMonths} oyga (${rateLabel}): oyiga ${money(perMonth)}`;
            if (installmentPillsEl) {
                installmentPillsEl.querySelectorAll('.installment-pill').forEach((btn) => {
                    btn.classList.toggle('is-active', Number(btn.dataset.months) === modalMonths);
                });
            }
        }

        if (installmentPillsEl) {
            installmentPillsEl.addEventListener('click', (e) => {
                const btn = e.target.closest('[data-months]');
                if (!btn) return;
                modalMonths = Number(btn.dataset.months);
                updateInstallmentText();
            });
        }

        // 6. Mahsulot tanlanganda batafsil ma'lumot modalini ochish
        function openProductModal(productId) {
            const p = PRODUCTS.find((item) => item.id === productId);
            if (!p || !modalBackdrop) return;
            currentModalProduct = p;
            modalQty = 1;
            modalMonths = 12;
            selectedVariant = p.colors[0] || 'Standart';
            pushRecent(p.id);

            const sale = getDiscountPercent(p);
            const saved = p.oldPrice - p.price;

            modalImg.src = resolveAsset(p.img);
            modalImg.alt = p.name;
            modalSale.textContent = `-${sale}%`;
            modalEnergy.textContent = p.badge;
            modalBrand.textContent = p.brand;
            modalCategory.textContent = p.categoryLabel;
            modalTitle.textContent = p.name;
            modalRating.innerHTML = `★★★★★ <span>${p.rating} • ${p.reviews} ta xaridor bahosi</span>`;
            modalPrice.textContent = money(p.price);
            modalOldPrice.textContent = money(p.oldPrice);
            modalSave.textContent = `Tejovingiz: ${money(saved)}`;
            modalDesc.textContent = p.description;
            modalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
            modalQtyValue.textContent = modalQty;
            updateInstallmentText();

            modalVariants.innerHTML = p.colors
                .map(
                    (c, idx) =>
                        `<button type="button" class="variant-pill ${idx === 0 ? 'is-selected' : ''}" data-variant="${c}">${c}</button>`
                )
                .join('');

            modalSpecs.innerHTML = p.specs
                .map(([label, val]) => `<div class="spec-item"><span>${label}</span><strong>${val}</strong></div>`)
                .join('');

            syncModalFav();
            modalBackdrop.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        function closeProductModal() {
            if (!modalBackdrop) return;
            modalBackdrop.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        function syncModalFav() {
            if (!modalFavBtn || !currentModalProduct) return;
            const liked = favs.has(currentModalProduct.id);
            modalFavBtn.classList.toggle('is-liked', liked);
            modalFavBtn.textContent = liked ? '♥' : '♡';
        }

        function toggleFavorite(productId) {
            if (favs.has(productId)) {
                favs.delete(productId);
                showToast('Sevimlilardan olib tashlandi');
            } else {
                favs.add(productId);
                showToast('❤️ Sevimlilarga qo‘shildi');
            }
            saveFavs();
            renderProducts();
            syncModalFav();
        }

        // 7. Mahsulotlarni taqqoslash funksiyasi
        function syncCompareBar() {
            if (!compareBar) return;
            compareBar.hidden = compareIds.size === 0;
            if (compareBarText) compareBarText.textContent = `${compareIds.size} ta texnika taqqoslash uchun tanlandi`;
        }

        function toggleCompare(productId) {
            if (compareIds.has(productId)) {
                compareIds.delete(productId);
            } else {
                if (compareIds.size >= 3) {
                    showToast('⚠️ Bir vaqtda ko‘pi bilan 3 ta texnikani taqqoslash mumkin');
                    return;
                }
                compareIds.add(productId);
                showToast('⚖️ Taqqoslash ro‘yxatiga qo‘shildi');
            }
            syncCompareBar();
            renderProducts();
        }

        function openCompareModal() {
            if (!compareModalBackdrop || !compareTableWrap) return;
            const items = [...compareIds].map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean);
            if (!items.length) return;

            const maxSpecs = Math.max(...items.map((p) => p.specs.length));
            let rowsHtml = '';
            for (let i = 0; i < maxSpecs; i++) {
                const label = items[0].specs[i] ? items[0].specs[i][0] : `Xususiyat ${i + 1}`;
                rowsHtml += `<tr><th>${label}</th>${items
                    .map((p) => `<td>${p.specs[i] ? `${p.specs[i][0]}: <strong>${p.specs[i][1]}</strong>` : '—'}</td>`)
                    .join('')}</tr>`;
            }

            compareTableWrap.innerHTML = `
                <table class="compare-table">
                    <thead>
                        <tr>
                            <th>Model</th>
                            ${items
                                .map(
                                    (p) => `
                                <td>
                                    <div class="compare-head-card">
                                        <img src="${resolveAsset(p.img)}" alt="${p.name}">
                                        <strong>${p.name}</strong>
                                        <button type="button" class="btn btn--primary" style="padding:8px 12px;font-size:12px;" data-compare-add="${p.id}">+ Savatga</button>
                                    </div>
                                </td>`
                                )
                                .join('')}
                        </tr>
                    </thead>
                    <tbody>
                        <tr><th>Brend</th>${items.map((p) => `<td>${p.brand}</td>`).join('')}</tr>
                        <tr><th>Narxi</th>${items.map((p) => `<td><strong>${money(p.price)}</strong></td>`).join('')}</tr>
                        <tr><th>Reyting</th>${items.map((p) => `<td>★ ${p.rating} (${p.reviews} baho)</td>`).join('')}</tr>
                        <tr><th>Asosiy belgi</th>${items.map((p) => `<td>${p.badge}</td>`).join('')}</tr>
                        ${rowsHtml}
                    </tbody>
                </table>`;

            compareModalBackdrop.classList.add('is-open');
            document.body.style.overflow = 'hidden';
        }

        function closeCompareModal() {
            if (!compareModalBackdrop) return;
            compareModalBackdrop.classList.remove('is-open');
            document.body.style.overflow = '';
        }

        if (compareOpenBtn) compareOpenBtn.addEventListener('click', openCompareModal);
        if (compareClearBtn) {
            compareClearBtn.addEventListener('click', () => {
                compareIds.clear();
                syncCompareBar();
                renderProducts();
            });
        }
        if (compareCloseBtn) compareCloseBtn.addEventListener('click', closeCompareModal);
        if (compareModalBackdrop) {
            compareModalBackdrop.addEventListener('click', (e) => {
                if (e.target === compareModalBackdrop) closeCompareModal();
                const addBtn = e.target.closest('[data-compare-add]');
                if (addBtn) addToCart(addBtn.dataset.compareAdd);
            });
        }

        // Katalogdagi kliklar
        if (productGrid) {
            productGrid.addEventListener('click', (e) => {
                const likeBtn = e.target.closest('[data-like-id]');
                if (likeBtn) {
                    e.stopPropagation();
                    toggleFavorite(likeBtn.dataset.likeId);
                    return;
                }

                const cmpBtn = e.target.closest('[data-compare-id]');
                if (cmpBtn) {
                    e.stopPropagation();
                    toggleCompare(cmpBtn.dataset.compareId);
                    return;
                }

                const addBtn = e.target.closest('[data-add-id]');
                if (addBtn) {
                    e.stopPropagation();
                    addToCart(addBtn.dataset.addId);
                    const old = addBtn.textContent;
                    addBtn.textContent = '✓ Qo‘shildi';
                    setTimeout(() => {
                        addBtn.textContent = old;
                    }, 1100);
                    return;
                }

                const card = e.target.closest('[data-product-id]');
                if (card) {
                    openProductModal(card.dataset.productId);
                }
            });

            productGrid.addEventListener('keydown', (e) => {
                if (e.key !== 'Enter') return;
                const card = e.target.closest('[data-product-id]');
                if (card && document.activeElement === card) {
                    openProductModal(card.dataset.productId);
                }
            });
        }

        if (heroSpotlight) {
            heroSpotlight.addEventListener('click', () => {
                openProductModal(heroSpotlight.dataset.productId || 'fridge-samsung-nofrost');
            });
        }

        if (quickTagsEl && searchInput) {
            quickTagsEl.addEventListener('click', (e) => {
                const tag = e.target.closest('[data-quick-query]');
                if (!tag) return;
                searchInput.value = tag.dataset.quickQuery;
                activeCategory = 'all';
                syncFilterButtons();
                renderProducts();
            });
        }

        if (filtersEl) {
            filtersEl.addEventListener('click', (e) => {
                const btn = e.target.closest('.filter');
                if (!btn) return;
                activeCategory = btn.dataset.filter;
                syncFilterButtons();
                renderProducts();
            });
        }
        if (searchInput) searchInput.addEventListener('input', renderProducts);
        if (sortSelect) sortSelect.addEventListener('change', renderProducts);
        if (favToggleBtn) {
            favToggleBtn.addEventListener('click', () => {
                onlyFavs = !onlyFavs;
                favToggleBtn.classList.toggle('is-active', onlyFavs);
                renderProducts();
                const productsSection = document.getElementById('products');
                if (onlyFavs && productsSection) productsSection.scrollIntoView({ behavior: 'smooth' });
            });
        }

        if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProductModal);
        if (modalBackdrop) {
            modalBackdrop.addEventListener('click', (e) => {
                if (e.target === modalBackdrop) closeProductModal();
            });
        }
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (modalBackdrop && modalBackdrop.classList.contains('is-open')) closeProductModal();
                if (compareModalBackdrop && compareModalBackdrop.classList.contains('is-open')) closeCompareModal();
            }
        });

        if (modalVariants) {
            modalVariants.addEventListener('click', (e) => {
                const pill = e.target.closest('[data-variant]');
                if (!pill) return;
                selectedVariant = pill.dataset.variant;
                modalVariants.querySelectorAll('.variant-pill').forEach((el) =>
                    el.classList.toggle('is-selected', el === pill)
                );
            });
        }

        if (modalQtyMinus) {
            modalQtyMinus.addEventListener('click', () => {
                if (modalQty > 1) {
                    modalQty -= 1;
                    modalQtyValue.textContent = modalQty;
                }
            });
        }
        if (modalQtyPlus) {
            modalQtyPlus.addEventListener('click', () => {
                modalQty += 1;
                modalQtyValue.textContent = modalQty;
            });
        }
        if (modalAddBtn) {
            modalAddBtn.addEventListener('click', () => {
                if (!currentModalProduct) return;
                addToCart(currentModalProduct.id, selectedVariant, modalQty);
                closeProductModal();
            });
        }
        if (modalFavBtn) {
            modalFavBtn.addEventListener('click', () => {
                if (!currentModalProduct) return;
                toggleFavorite(currentModalProduct.id);
            });
        }

        renderProducts();
        syncCompareBar();
    }

    // ---------- /savat sahifasi ----------
    function initCartPage() {
        const container = document.getElementById('cartPageContent');
        if (!container) return;

        function renderCartPage() {
            if (!cart.length) {
                container.innerHTML = `
                    <div class="empty-state">
                        <div class="empty-state__icon">🛒</div>
                        <h2>Savat bo‘sh</h2>
                        <p>Hozircha savatingizda maishiy texnika tanlanmagan. Katalogga o‘tib o‘zingizga mos texnikani tanlang.</p>
                        <a href="${pageUrl('home')}#products" class="btn btn--primary">Katalogga o‘tish →</a>
                    </div>`;
                return;
            }

            const totalQty = cart.reduce((s, i) => s + i.qty, 0);
            const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0);
            const promo = getActivePromo();
            const discount = promo ? Math.round(subtotal * promo.rate) : 0;
            const finalTotal = subtotal - discount;

            container.innerHTML = `
                <div class="checkout-layout">
                    <div class="panel-card">
                        <h2>Tanlangan texnikalar (${totalQty} dona)</h2>
                        <div class="cart-page-list">
                            ${cart
                                .map(
                                    (item, idx) => `
                                <div class="cart-page-row">
                                    <img src="${resolveAsset(item.img)}" alt="${item.name}">
                                    <div>
                                        <h3>${item.name}</h3>
                                        <p>Rang: ${item.variant} • Dona narxi: ${money(item.price)}</p>
                                    </div>
                                    <div class="cart-item__qty">
                                        <button type="button" data-page-minus="${idx}">−</button>
                                        <span>${item.qty}</span>
                                        <button type="button" data-page-plus="${idx}">+</button>
                                    </div>
                                    <div class="cart-page-row__price">
                                        <div>${money(item.price * item.qty)}</div>
                                        <button type="button" class="remove-btn" data-page-remove="${idx}">O‘chirish</button>
                                    </div>
                                </div>`
                                )
                                .join('')}
                        </div>
                    </div>

                    <aside class="panel-card">
                        <h2>Buyurtma xulosasi</h2>
                        <div class="promo-box">
                            <input type="text" id="promoInput" placeholder="Promokod (masalan: TEXNO10)" value="${promo ? promo.code : ''}">
                            <button type="button" class="btn btn--outline" id="applyPromoBtn" style="padding:10px 14px;">Qo‘llash</button>
                        </div>
                        ${promo ? `<div class="promo-msg" style="color:var(--primary);">✓ ${promo.code} qo‘llandi (-${Math.round(promo.rate * 100)}%)</div>` : ''}
                        <div class="summary-rows">
                            <div class="summary-row"><span>Mahsulotlar (${totalQty} dona)</span><span>${money(subtotal)}</span></div>
                            ${discount ? `<div class="summary-row" style="color:var(--accent);font-weight:700;"><span>Promokod chegirmasi</span><span>-${money(discount)}</span></div>` : ''}
                            <div class="summary-row"><span>Yetkazib berish</span><span style="color:var(--primary);font-weight:700;">Bepul</span></div>
                            <div class="summary-row summary-row--total"><span>Jami to‘lov</span><strong>${money(finalTotal)}</strong></div>
                        </div>
                        <a href="${pageUrl('buyurtma')}" id="goToOrderBtn" class="btn btn--accent btn--full">Buyurtma berish →</a>
                    </aside>
                </div>`;
        }

        container.addEventListener('click', (e) => {
            const plus = e.target.closest('[data-page-plus]');
            const minus = e.target.closest('[data-page-minus]');
            const remove = e.target.closest('[data-page-remove]');
            const applyPromo = e.target.closest('#applyPromoBtn');

            if (applyPromo) {
                const input = document.getElementById('promoInput');
                const code = (input ? input.value : '').trim().toUpperCase();
                if (PROMO_CODES[code]) {
                    setActivePromo(code);
                    showToast(`🎉 ${code} promokodi qo‘llandi!`);
                } else {
                    setActivePromo('');
                    showToast('❌ Bunday promokod topilmadi (TEXNO10 ni sinang)');
                }
                renderCartPage();
                return;
            }

            if (plus) {
                const i = Number(plus.dataset.pagePlus);
                if (cart[i]) {
                    cart[i].qty += 1;
                    saveCart(cart);
                    renderCartPage();
                    renderCartDrawer();
                }
            }
            if (minus) {
                const i = Number(minus.dataset.pageMinus);
                if (cart[i]) {
                    cart[i].qty -= 1;
                    if (cart[i].qty <= 0) cart.splice(i, 1);
                    saveCart(cart);
                    renderCartPage();
                    renderCartDrawer();
                }
            }
            if (remove) {
                const i = Number(remove.dataset.pageRemove);
                cart.splice(i, 1);
                saveCart(cart);
                renderCartPage();
                renderCartDrawer();
            }
        });

        renderCartPage();
    }

    // ---------- /buyurtma sahifasi ----------
    function initCheckoutPage() {
        const root = document.getElementById('checkoutPageContent');
        if (!root) return;

        if (!cart.length) {
            root.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state__icon">📦</div>
                    <h2>Savat bo‘sh</h2>
                    <p>Buyurtma rasmiylashtirish uchun avval katalogdan kamida bitta maishiy texnika tanlang.</p>
                    <a href="${pageUrl('home')}#products" class="btn btn--primary">Katalogga o‘tish →</a>
                </div>`;
            return;
        }

        const totalQty = cart.reduce((s, i) => s + i.qty, 0);
        const subtotal = cart.reduce((s, i) => s + i.qty * i.price, 0);
        const promo = getActivePromo();
        const discount = promo ? Math.round(subtotal * promo.rate) : 0;
        const totalPrice = subtotal - discount;

        root.innerHTML = `
            <div class="checkout-layout">
                <div class="panel-card">
                    <h2>Yetkazib berish ma’lumotlari</h2>
                    <form class="order-form" id="orderForm" novalidate>
                        <div class="field" id="fieldName">
                            <label for="orderName">Ismingiz</label>
                            <input type="text" id="orderName" name="ism" placeholder="Masalan: Azizbek" autocomplete="name" required>
                            <small class="field-error" id="errName">Ism kamida 2 ta harfdan iborat bo‘lishi kerak.</small>
                        </div>

                        <div class="field" id="fieldPhone">
                            <label for="orderPhone">Telefon raqamingiz</label>
                            <input type="tel" id="orderPhone" name="telefon" value="+998 " placeholder="+998 90 123 45 67" autocomplete="tel" required>
                            <small class="field-error" id="errPhone">Telefon raqami +998 va 9 ta raqamdan iborat bo‘lishi kerak.</small>
                        </div>

                        <div class="field" id="fieldAddress">
                            <label for="orderAddress">Yetkazib berish manzili</label>
                            <textarea id="orderAddress" name="manzil" rows="3" placeholder="Shahar, tuman, ko‘cha va uy raqami..." required></textarea>
                            <small class="field-error" id="errAddress">Manzil kamida 5 ta belgidan iborat bo‘lishi kerak.</small>
                        </div>

                        <button type="submit" class="btn btn--primary btn--full">Buyurtmani tasdiqlash</button>
                    </form>
                </div>

                <aside class="panel-card">
                    <h2>Sizning buyurtmangiz</h2>
                    <div class="summary-rows">
                        ${cart
                            .map(
                                (item) => `
                            <div class="summary-row">
                                <span>${item.name} × ${item.qty}</span>
                                <strong>${money(item.price * item.qty)}</strong>
                            </div>`
                            )
                            .join('')}
                        ${discount ? `<div class="summary-row" style="color:var(--accent);font-weight:700;"><span>Promokod (${promo.code})</span><span>-${money(discount)}</span></div>` : ''}
                        <div class="summary-row"><span>Yetkazib berish</span><span style="color:var(--primary);font-weight:700;">Bepul</span></div>
                        <div class="summary-row summary-row--total">
                            <span>Jami (${totalQty} dona)</span>
                            <strong>${money(totalPrice)}</strong>
                        </div>
                    </div>
                </aside>
            </div>`;

        const form = document.getElementById('orderForm');
        const nameInput = document.getElementById('orderName');
        const phoneInput = document.getElementById('orderPhone');
        const addressInput = document.getElementById('orderAddress');
        const fieldName = document.getElementById('fieldName');
        const fieldPhone = document.getElementById('fieldPhone');
        const fieldAddress = document.getElementById('fieldAddress');

        function enforcePhonePrefix() {
            const val = phoneInput.value;
            if (!val.startsWith('+998')) {
                const digitsOnly = val.replace(/[^\d]/g, '');
                const tail = digitsOnly.startsWith('998') ? digitsOnly.slice(3) : digitsOnly;
                phoneInput.value = '+998 ' + tail;
            }
        }

        phoneInput.addEventListener('focus', () => {
            if (!phoneInput.value.trim()) phoneInput.value = '+998 ';
        });

        phoneInput.addEventListener('input', () => {
            enforcePhonePrefix();
            if (isPhoneValid(phoneInput.value)) fieldPhone.classList.remove('is-invalid');
        });

        nameInput.addEventListener('input', () => {
            if (isNameValid(nameInput.value)) fieldName.classList.remove('is-invalid');
        });

        addressInput.addEventListener('input', () => {
            if (isAddressValid(addressInput.value)) fieldAddress.classList.remove('is-invalid');
        });

        function isNameValid(val) {
            const letters = val.trim().match(/[A-Za-zА-Яа-яЁёЎўҚқҒғҲҳ]/g) || [];
            return letters.length >= 2;
        }

        function isPhoneValid(val) {
            const normalized = val.replace(/\s+/g, '');
            return /^\+998\d{9}$/.test(normalized);
        }

        function isAddressValid(val) {
            return val.trim().length >= 5;
        }

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            enforcePhonePrefix();

            const nameOk = isNameValid(nameInput.value);
            const phoneOk = isPhoneValid(phoneInput.value);
            const addressOk = isAddressValid(addressInput.value);

            fieldName.classList.toggle('is-invalid', !nameOk);
            fieldPhone.classList.toggle('is-invalid', !phoneOk);
            fieldAddress.classList.toggle('is-invalid', !addressOk);

            if (!nameOk || !phoneOk || !addressOk) return;

            const customerName = nameInput.value.trim();
            const orderPayload = {
                ism: customerName,
                telefon: phoneInput.value.trim(),
                manzil: addressInput.value.trim(),
                promokod: promo ? promo.code : null,
                chegirma: discount,
                mahsulotlar: cart.map((item) => ({
                    nomi: item.name,
                    variant: item.variant,
                    soni: item.qty,
                    narxi: item.price
                })),
                jamiSumma: totalPrice,
                vaqt: new Date().toISOString()
            };

            console.log('Yangi buyurtma:', orderPayload);

            // Savat va promokodni tozalash
            saveCart([]);
            setActivePromo('');
            renderCartDrawer();

            root.innerHTML = `
                <div class="success-state">
                    <div class="success-state__icon">✓</div>
                    <h2 id="thankYouHeading"></h2>
                    <p>Buyurtmangiz muvaffaqiyatli qabul qilindi. Operatorlarimiz tez orada siz bilan bog‘lanishadi.</p>
                    <a href="${pageUrl('home')}#products" class="btn btn--primary">Katalogga qaytish</a>
                </div>`;
            document.getElementById('thankYouHeading').textContent = `Rahmat, ${customerName}!`;
        });
    }

    initCommonShell();
    if (PAGE === 'home') initHomePage();
    if (PAGE === 'cart') initCartPage();
    if (PAGE === 'checkout') initCheckoutPage();
})();
