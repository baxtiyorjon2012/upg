import { useEffect, useMemo, useRef, useState } from 'react'
import products from './data/products.json'
import './App.css'

const CATEGORIES = [
  { id: 'playstation', nomi: 'PlayStation', rasm: '/images/ps5-pro.svg', emoji: '🎮' },
  { id: 'gaming-pc', nomi: 'GTA 6 Kuchli PC', rasm: '/images/gaming-pc.svg', emoji: '🖥️' },
  { id: 'muzlatgich', nomi: 'Muzlatgichlar', rasm: '/images/fridge.svg', emoji: '❄️' },
  { id: 'kir-yuvish', nomi: 'Kir yuvish', rasm: '/images/washer.svg', emoji: '🫧' },
  { id: 'konditsioner', nomi: 'Konditsionerlar', rasm: '/images/ac.svg', emoji: '💨' },
  { id: 'televizor', nomi: 'Televizorlar', rasm: '/images/tv.svg', emoji: '📺' },
  { id: 'oshxona', nomi: 'Oshxona texnikasi', rasm: '/images/coffee.svg', emoji: '☕' },
  { id: 'changyutgich', nomi: 'Changyutgichlar', rasm: '/images/vacuum.svg', emoji: '🤖' },
  { id: 'iqlim', nomi: 'Iqlim nazorati', rasm: '/images/purifier.svg', emoji: '🌿' },
  { id: 'idish-yuvish', nomi: 'Idish yuvish', rasm: '/images/dishwasher.svg', emoji: '🍽️' },
]

const SORTS = [
  { id: 'default', nomi: 'Ommabopligi bo‘yicha' },
  { id: 'price-asc', nomi: 'Arzonidan qimmatiga' },
  { id: 'price-desc', nomi: 'Qimmatidan arzoniga' },
  { id: 'discount', nomi: 'Chegirmasi katta' },
]

const QUICK = [
  { nomi: '🔥 GTA 6 PC', q: 'GTA 6' },
  { nomi: '🎮 PlayStation', q: 'PlayStation' },
  { nomi: '⚡ RTX 5090', q: 'RTX 5090' },
  { nomi: 'Samsung', q: 'Samsung' },
  { nomi: 'Bosch', q: 'Bosch' },
  { nomi: 'Inverter', q: 'Inverter' },
  { nomi: 'Barchasi', q: '' },
]

const FEATURES = [
  { icon: '🚚', nomi: 'Eshikkacha yetkazish', matn: 'Katta texnikalarni ham qavatga bepul ko‘tarib kiramiz.' },
  { icon: '🛠️', nomi: 'Mutaxassis ko‘magi', matn: 'Har bir texnikaning o‘lchami va quvvatini tanlashda yordam.' },
  { icon: '✅', nomi: '100% Original', matn: 'Faqat rasmiy distribyutorlardan sertifikatlangan mahsulotlar.' },
  { icon: '📞', nomi: '24/7 Aloqa', matn: 'Buyurtma holati va servis bo‘yicha doimiy qo‘llab-quvvatlash.' },
]

const CART_KEY = 'texnouy_cart_v2'
const FAV_KEY = 'texnouy_favs_v2'

const money = (n) => Number(n || 0).toLocaleString('uz-UZ').replace(/,/g, ' ') + " so'm"
const discount = (p) => (p.eski_narx > p.narx ? Math.round((1 - p.narx / p.eski_narx) * 100) : 0)

function useStored(key, fallback) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? JSON.parse(raw) : fallback
    } catch {
      return fallback
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* ignore */
    }
  }, [key, value])
  return [value, setValue]
}

function Logo({ footer }) {
  return (
    <span className={`logo${footer ? ' logo--footer' : ''}`}>
      <span className="logo__icon">T</span>
      <span className="logo__text">TEXNOUY<span>.UZ</span></span>
    </span>
  )
}

function App() {
  const [cart, setCart] = useStored(CART_KEY, [])
  const [favs, setFavs] = useStored(FAV_KEY, [])
  const [compare, setCompare] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [sort, setSort] = useState('default')
  const [rgb, setRgb] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [countdown, setCountdown] = useState('05:42:19')
  const [spot, setSpot] = useState(0)

  const [selected, setSelected] = useState(null)
  const [modalQty, setModalQty] = useState(1)
  const [modalColor, setModalColor] = useState('')
  const [months, setMonths] = useState(12)

  const toastTimer = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('rgb-on', rgb)
  }, [rgb])

  useEffect(() => {
    const end = Date.now() + 5 * 3600 * 1000 + 42 * 60 * 1000
    const id = setInterval(() => {
      let left = Math.max(0, end - Date.now())
      const h = String(Math.floor(left / 3600000)).padStart(2, '0')
      const m = String(Math.floor((left % 3600000) / 60000)).padStart(2, '0')
      const s = String(Math.floor((left % 60000) / 1000)).padStart(2, '0')
      setCountdown(`${h}:${m}:${s}`)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setSelected(null)
        setCartOpen(false)
        setCompareOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    document.body.style.overflow = selected || cartOpen || compareOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected, cartOpen, compareOpen])

  const spots = useMemo(() => products.filter((p) => discount(p) >= 20).slice(0, 5), [])
  const spotProduct = spots[spot % (spots.length || 1)] || products[0]

  const list = useMemo(() => {
    const q = search.trim().toLowerCase()
    let items = products.filter((p) => {
      const okCat = filter === 'all' || p.kategoriya === filter
      const okSearch =
        !q ||
        p.nomi.toLowerCase().includes(q) ||
        p.brend.toLowerCase().includes(q) ||
        p.qisqa.toLowerCase().includes(q)
      return okCat && okSearch
    })
    if (sort === 'price-asc') items = [...items].sort((a, b) => a.narx - b.narx)
    if (sort === 'price-desc') items = [...items].sort((a, b) => b.narx - a.narx)
    if (sort === 'discount') items = [...items].sort((a, b) => discount(b) - discount(a))
    return items
  }, [search, filter, sort])

  const cartCount = cart.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cart.reduce((s, i) => s + i.qty * i.narx, 0)

  function showToast(text) {
    setToast(text)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2200)
  }

  function addToCart(product, qty = 1, color) {
    setCart((prev) => {
      const id = product.id + (color ? `-${color}` : '')
      const found = prev.find((i) => i.key === id)
      if (found) return prev.map((i) => (i.key === id ? { ...i, qty: i.qty + qty } : i))
      return [
        ...prev,
        {
          key: id,
          id: product.id,
          nomi: product.nomi,
          narx: product.narx,
          rasm: product.rasm,
          rang: color || product.ranglar?.[0] || '',
          qty,
        },
      ]
    })
    showToast('✅ Savatga qo‘shildi')
  }

  function changeQty(key, delta) {
    setCart((prev) =>
      prev.map((i) => (i.key === key ? { ...i, qty: i.qty + delta } : i)).filter((i) => i.qty > 0)
    )
  }

  function toggleFav(id) {
    setFavs((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  function toggleCompare(id) {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 3) {
        showToast('3 tadan ko‘p modelni taqqoslab bo‘lmaydi')
        return prev
      }
      return [...prev, id]
    })
  }

  function openProduct(p) {
    setSelected(p)
    setModalQty(1)
    setModalColor(p.ranglar?.[0] || '')
    setMonths(12)
  }

  const compareItems = products.filter((p) => compare.includes(p.id))

  return (
    <>
      <div className="topbar">
        <div className="container topbar__inner">
          <span>
            🚚 Toshkentda <span className="topbar__highlight">bepul yetkazish</span> •{' '}
            <span className="topbar__promo">🎁 Promokod: TEXNO10 (-10%)</span>
          </span>
          <span className="topbar__right">☎ +998 90 123 45 67 &nbsp;•&nbsp; Har kuni 09:00–21:00</span>
        </div>
      </div>

      <header className="header" id="top">
        <div className="container header__inner">
          <a href="#top" className="logo" aria-label="TEXNOUY.UZ bosh sahifa">
            <Logo />
          </a>

          <nav className={`nav${menuOpen ? ' is-open' : ''}`}>
            <a href="#categories" onClick={() => setMenuOpen(false)}>Katalog</a>
            <a href="#products" onClick={() => setMenuOpen(false)}>Texnikalar</a>
            <a href="#deals" onClick={() => setMenuOpen(false)}>Aksiyalar</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>Afzalliklar</a>
            <a href="#products" onClick={() => { setMenuOpen(false); setCartOpen(true) }}>Savat</a>
          </nav>

          <div className="header__actions">
            <label className="search">
              <span>⌕</span>
              <input
                type="search"
                placeholder="Texnika yoki brend..."
                aria-label="Mahsulot qidirish"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>
            <button type="button" className="rgb-toggle" aria-pressed={rgb} onClick={() => setRgb((v) => !v)} title="RGB svetni yoqish/o‘chirish">
              <span className="rgb-toggle__dot" />
              <span>RGB Svet: {rgb ? 'ON' : 'OFF'}</span>
            </button>
            <button type="button" className={`icon-pill${favs.length ? ' is-active' : ''}`} aria-label="Sevimlilar" onClick={() => setFilter('all')}>
              ♥ <span>{favs.length}</span>
            </button>
            <button type="button" className="cart-btn" onClick={() => setCartOpen(true)} aria-label="Savatni ochish">
              🛒 Savat <span className="cart-btn__count">{cartCount}</span>
            </button>
            <button type="button" className="menu-btn" aria-label="Menyu" onClick={() => setMenuOpen((v) => !v)}>☰</button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="rgb-orb rgb-orb--1" />
          <div className="rgb-orb rgb-orb--2" />
          <div className="rgb-orb rgb-orb--3" />

          <div className="container hero__inner">
            <div className="hero__content">
              <span className="hero__badge">✦ 32+ model • Maishiy texnika, PS5 Pro &amp; GTA 6 PC</span>
              <h1>Uyingiz uchun <em>aqlli</em> texnika va kuchli PC</h1>
              <p>
                Muzlatgichlar, kir yuvish mashinalari, konditsionerlar hamda eng zamonaviy
                PlayStation 5 Pro va RTX 5090 GTA 6 kompyuterlari. Har bir mahsulot haqida
                to‘liq ma’lumot va taqqoslash imkoniyati.
              </p>

              <div className="flash-bar">
                <span className="flash-bar__pulse" />
                <span>Kun chegirmalari tugashiga:</span>
                <strong>{countdown}</strong>
              </div>

              <div className="hero__buttons">
                <a href="#products" className="btn btn--light">Katalogni ko‘rish →</a>
                <a href="#deals" className="btn btn--outline-light">0% Bo‘lib to‘lash</a>
              </div>

              <div className="hero__stats">
                <div><strong>32+ model</strong><span>texnika, PS5 va GTA 6 PC</span></div>
                <div><strong>0% foiz</strong><span>12 oygacha muddatli to‘lov</span></div>
                <div><strong>3 yilgacha</strong><span>rasmiy servis kafolati</span></div>
              </div>
            </div>

            <div className="hero__showroom">
              <div className="rgb-frame">
                <div className="hero__scene">
                  <img src="/images/hero-kitchen.svg" alt="Zamonaviy aqlli oshxona texnikalari" width="800" height="600" fetchPriority="high" decoding="async" />
                </div>
              </div>

              <div className="hero__spotlight-wrap">
                <div className="hero__spotlight" role="button" tabIndex={0} onClick={() => openProduct(spotProduct)} onKeyDown={(e) => e.key === 'Enter' && openProduct(spotProduct)}>
                  <img src={spotProduct.rasm} alt={spotProduct.nomi} width="800" height="600" decoding="async" />
                  <div className="hero__spotlight-meta">
                    <span className="hero__spotlight-tag">Kun taklifi • -{discount(spotProduct)}%</span>
                    <h3>{spotProduct.nomi}</h3>
                    <strong>{money(spotProduct.narx)}</strong>
                  </div>
                  <div className="spotlight-nav">
                    <button type="button" aria-label="Oldingi taklif" onClick={(e) => { e.stopPropagation(); setSpot((v) => (v - 1 + spots.length) % spots.length) }}>‹</button>
                    <button type="button" aria-label="Keyingi taklif" onClick={(e) => { e.stopPropagation(); setSpot((v) => (v + 1) % spots.length) }}>›</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="trust-strip">
          <div className="container trust-strip__grid">
            <div className="trust-strip__item"><span>🛡️</span><div><strong>Rasmiy kafolat</strong><br />Servis markazi cheki bilan</div></div>
            <div className="trust-strip__item"><span>⚖️</span><div><strong>Yonma-yon taqqoslash</strong><br />3 tagacha modelni solishtiring</div></div>
            <div className="trust-strip__item"><span>💳</span><div><strong>Qulay to‘lov</strong><br />UzCard, Humo, Naqd va Bo‘lib to‘lash</div></div>
            <div className="trust-strip__item"><span>🎁</span><div><strong>TEXNO10 promokodi</strong><br />Savatda qo‘shimcha -10% chegirma</div></div>
          </div>
        </div>

        <section className="section categories" id="categories">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">Katalog</span>
                <h2>Uy va oshxona bo‘limlari</h2>
              </div>
              <p>10 ta toifa va 32 ta zamonaviy mahsulot — maishiy texnika, PlayStation va GTA 6 kompyuterlari.</p>
            </div>

            <div className="category-grid">
              {CATEGORIES.map((c) => {
                const count = products.filter((p) => p.kategoriya === c.id).length
                return (
                  <button key={c.id} type="button" className="category-card" onClick={() => { setFilter(c.id); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }) }}>
                    <span className="category-card__img"><img src={c.rasm} alt={c.nomi} width="800" height="600" loading="lazy" decoding="async" /></span>
                    <span className="category-card__info">
                      <span className="category-card__title">{c.emoji} {c.nomi}</span>
                      <span className="category-card__count">{count} ta model</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="section products" id="products">
          <div className="container">
            <div className="section__head">
              <div>
                <span className="eyebrow">Kengaytirilgan katalog</span>
                <h2>Texnika, PlayStation va GTA 6 PC katalogi</h2>
              </div>
              <p>Ma’lumot olish uchun kartani bosing yoki <strong>⚖</strong> tugmasi bilan modellarni solishtiring.</p>
            </div>

            <div className="quick-tags">
              <span className="quick-tags__label">Tezkor qidiruv:</span>
              {QUICK.map((t) => (
                <button key={t.nomi} type="button" className="quick-tag" onClick={() => setSearch(t.q)}>{t.nomi}</button>
              ))}
            </div>

            <div className="catalog-toolbar">
              <div className="filters">
                <button type="button" className={`filter${filter === 'all' ? ' is-active' : ''}`} onClick={() => setFilter('all')}>Hammasi</button>
                {CATEGORIES.map((c) => (
                  <button key={c.id} type="button" className={`filter${filter === c.id ? ' is-active' : ''}`} onClick={() => setFilter(c.id)}>
                    {c.emoji} {c.nomi}
                  </button>
                ))}
              </div>
              <div className="toolbar-right">
                <span className="results-count">{list.length} ta mahsulot</span>
                <select className="sort-select" aria-label="Saralash" value={sort} onChange={(e) => setSort(e.target.value)}>
                  {SORTS.map((s) => <option key={s.id} value={s.id}>{s.nomi}</option>)}
                </select>
              </div>
            </div>

            {list.length === 0 ? (
              <p className="no-results">So‘rovingiz bo‘yicha texnika topilmadi 😕 Boshqa bo‘lim yoki so‘z bilan sinab ko‘ring.</p>
            ) : (
              <div className="product-grid">
                {list.map((p) => {
                  const liked = favs.includes(p.id)
                  const compared = compare.includes(p.id)
                  const d = discount(p)
                  return (
                    <article className="product" key={p.id} onClick={() => openProduct(p)}>
                      <div className="product__media">
                        <img src={p.rasm} alt={p.nomi} width="800" height="600" loading="lazy" decoding="async" />
                        <div className="product__badges">
                          {d > 0 && <span className="product__sale">-{d}%</span>}
                          <span className="product__energy">{p.belgi}</span>
                        </div>
                        <div className="product__media-actions">
                          <button
                            type="button"
                            className={`product__like${liked ? ' is-liked' : ''}`}
                            aria-label="Sevimlilarga qo‘shish"
                            onClick={(e) => { e.stopPropagation(); toggleFav(p.id) }}
                          >♡</button>
                          <button
                            type="button"
                            className={`product__compare${compared ? ' is-compared' : ''}`}
                            aria-label="Taqqoslashga qo‘shish"
                            onClick={(e) => { e.stopPropagation(); toggleCompare(p.id) }}
                          >⚖</button>
                        </div>
                      </div>
                      <div className="product__body">
                        <span className="product__brand">{p.brend}</span>
                        <h3>{p.nomi}</h3>
                        <p className="product__spec-mini">{p.qisqa}</p>
                        <p className="product__rating">★★★★★ <span>{p.reytinq} ({p.sharhlar})</span></p>
                        <div className="product__price">
                          <strong>{money(p.narx)}</strong>
                          {p.eski_narx > p.narx && <del>{money(p.eski_narx)}</del>}
                        </div>
                        <span className="product__monthly">12 oy: {money(Math.round(p.narx / 12))}/oy</span>
                        <div className="product__actions">
                          <button type="button" className="info-btn" onClick={(e) => { e.stopPropagation(); openProduct(p) }}>Batafsil</button>
                          <button type="button" className="add-btn" onClick={(e) => { e.stopPropagation(); addToCart(p) }}>Savatga qo‘shish</button>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        <section className="section deals" id="deals">
          <div className="container deals__grid">
            <div className="deal-card deal-card--teal">
              <div>
                <span className="deal-card__label">MUDDATLI TO‘LOV 0%</span>
                <h3>Bugun oling,<br />12 oyda bo‘lib to‘lang</h3>
                <p>Boshlang‘ich to‘lovsiz va ortiqcha ustamalarsiz pasport orqali tezkor rasmiylashtirish.</p>
                <a href="#products" className="btn btn--light">Modellar ro‘yxati →</a>
              </div>
              <img src="/images/washer.svg" alt="Kir yuvish mashinasi aksiyasi" width="800" height="600" loading="lazy" decoding="async" />
            </div>

            <div className="deal-card deal-card--warm">
              <div>
                <span className="deal-card__label">PROMOKOD: TEXNO10</span>
                <h3>Savatda qo‘shimcha<br />-10% chegirma oling</h3>
                <p>Buyurtma berishdan oldin savat oynasida <strong>TEXNO10</strong> kodidan foydalaning.</p>
                <button type="button" className="btn btn--dark" onClick={() => setCartOpen(true)}>Savatga o‘tish →</button>
              </div>
              <img src="/images/airfryer.svg" alt="Oshxona texnikasi aksiyasi" width="800" height="600" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="container">
            <div className="section__head section__head--center">
              <div>
                <span className="eyebrow">Nega TEXNOUY.UZ?</span>
                <h2>Uyingiz uchun ishonchli hamkor</h2>
              </div>
              <p>Original maishiy texnikalar, shaffof narxlar va uy eshigigacha ehtiyotkor yetkazib berish.</p>
            </div>
            <div className="features">
              {FEATURES.map((f) => (
                <div className="feature" key={f.nomi}>
                  <span>{f.icon}</span>
                  <h3>{f.nomi}</h3>
                  <p>{f.matn}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {compare.length > 0 && (
        <div className="compare-bar">
          <span className="compare-bar__text">{compare.length} ta texnika tanlandi</span>
          <button type="button" className="btn btn--accent" style={{ padding: '8px 14px', fontSize: 12 }} onClick={() => setCompareOpen(true)}>Taqqoslash →</button>
          <button type="button" className="compare-bar__clear" onClick={() => setCompare([])}>Tozalash</button>
        </div>
      )}

      {compareOpen && (
        <div className="modal-backdrop is-open" role="dialog" aria-modal="true" onClick={() => setCompareOpen(false)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="product-modal__close" aria-label="Yopish" onClick={() => setCompareOpen(false)}>✕</button>
            <span className="eyebrow">Yonma-yon solishtirish</span>
            <h2 style={{ marginBottom: 8 }}>Texnikalarni taqqoslash</h2>
            <div className="compare-table-wrap">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th />
                    {compareItems.map((p) => (
                      <th key={p.id}>
                        <span className="compare-head-card">
                          <img src={p.rasm} alt={p.nomi} width="800" height="600" loading="lazy" decoding="async" />
                          <strong>{p.nomi}</strong>
                          <span>{money(p.narx)}</span>
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr><th>Brend</th>{compareItems.map((p) => <td key={p.id}>{p.brend}</td>)}</tr>
                  <tr><th>Toifa</th>{compareItems.map((p) => <td key={p.id}>{p.kategoriya_nomi}</td>)}</tr>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <tr key={i}>
                      <th>{compareItems[0]?.xususiyatlar[i]?.[0] || ''}</th>
                      {compareItems.map((p) => <td key={p.id}>{p.xususiyatlar[i]?.[1] || '—'}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {selected && (
        <div className="modal-backdrop is-open" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="product-modal__close" aria-label="Yopish" onClick={() => setSelected(null)}>✕</button>
            <div className="product-modal__grid">
              <div>
                <div className="product-modal__visual">
                  <img src={selected.rasm} alt={selected.nomi} width="800" height="600" loading="lazy" decoding="async" />
                  <div className="product-modal__badges">
                    {discount(selected) > 0 && <span className="product__sale">-{discount(selected)}%</span>}
                    <span className="product__energy">{selected.belgi}</span>
                  </div>
                  <div className="product-modal__stock">✓ Omborda mavjud • Toshkentda bugun yetkaziladi</div>
                </div>
              </div>

              <div>
                <div className="product-modal__meta">
                  <span className="product-modal__brand">{selected.brend}</span>
                  <span>•</span>
                  <span>{selected.kategoriya_nomi}</span>
                </div>
                <h2 className="product-modal__title">{selected.nomi}</h2>
                <div className="product-modal__rating">★★★★★ <span>{selected.reytinq} ({selected.sharhlar} sharh)</span></div>

                <div className="product-modal__price-box">
                  <div className="product-modal__price-row">
                    <strong>{money(selected.narx)}</strong>
                    {selected.eski_narx > selected.narx && <del>{money(selected.eski_narx)}</del>}
                  </div>
                  {selected.eski_narx > selected.narx && (
                    <div className="product-modal__save">Tejaysiz: {money(selected.eski_narx - selected.narx)}</div>
                  )}
                  <div className="installment-calc">
                    <div className="installment-pills">
                      {[3, 6, 12, 24].map((m) => (
                        <button key={m} type="button" className={`installment-pill${months === m ? ' is-active' : ''}`} onClick={() => setMonths(m)}>
                          {m} oy{m === 12 ? ' (0%)' : ''}
                        </button>
                      ))}
                    </div>
                    <div className="product-modal__installment">
                      {months} oyga: {money(Math.round(selected.narx / months))} / oy
                    </div>
                  </div>
                </div>

                <p className="product-modal__desc">{selected.tavsif}</p>
                <ul className="product-modal__highlights">
                  {selected.ustunliklar.map((u) => <li key={u}>{u}</li>)}
                </ul>

                <div className="variant-group">
                  <span className="variant-group__label">Rangni tanlang:</span>
                  <div className="variant-pills">
                    {selected.ranglar.map((r) => (
                      <button key={r} type="button" className={`variant-pill${modalColor === r ? ' is-selected' : ''}`} onClick={() => setModalColor(r)}>{r}</button>
                    ))}
                  </div>
                </div>

                <div className="product-modal__actions">
                  <div className="qty-stepper">
                    <button type="button" aria-label="Kamaytirish" onClick={() => setModalQty((q) => Math.max(1, q - 1))}>−</button>
                    <span>{modalQty}</span>
                    <button type="button" aria-label="Oshirish" onClick={() => setModalQty((q) => q + 1)}>+</button>
                  </div>
                  <button
                    type="button"
                    className="btn btn--primary"
                    style={{ flex: 1, height: 46 }}
                    onClick={() => { addToCart(selected, modalQty, modalColor); setSelected(null); setCartOpen(true) }}
                  >
                    Savatga qo‘shish
                  </button>
                  <button type="button" className={`product__like product-modal__fav-btn${favs.includes(selected.id) ? ' is-liked' : ''}`} aria-label="Sevimlilar" onClick={() => toggleFav(selected.id)}>♡</button>
                </div>

                <div className="specs-box">
                  <h4>Texnik xususiyatlari</h4>
                  <div className="specs-grid">
                    {selected.xususiyatlar.map(([k, v]) => (
                      <div className="spec-item" key={k}><span>{k}</span><strong>{v}</strong></div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className={`overlay${cartOpen ? ' is-visible' : ''}`} onClick={() => setCartOpen(false)} />
      <aside className={`cart-drawer${cartOpen ? ' is-open' : ''}`} aria-label="Savat">
        <div className="cart-drawer__head">
          <h2>Savatingiz <span>({cartCount})</span></h2>
          <button type="button" aria-label="Yopish" onClick={() => setCartOpen(false)}>✕</button>
        </div>
        <div className="cart-drawer__list">
          {cart.length === 0 ? (
            <p className="cart-empty">Savatingiz hozircha bo‘sh. Katalogdan texnika tanlang 😊</p>
          ) : (
            cart.map((i) => (
              <div className="cart-item" key={i.key}>
                <div className="cart-item__left">
                  <img className="cart-item__thumb" src={i.rasm} alt={i.nomi} width="800" height="600" loading="lazy" decoding="async" />
                  <div className="cart-item__info">
                    <strong>{i.nomi}</strong>
                    <span className="cart-item__variant">{i.rang}</span>
                    <span className="cart-item__price">{money(i.narx * i.qty)}</span>
                  </div>
                </div>
                <div className="cart-item__qty">
                  <button type="button" aria-label="Kamaytirish" onClick={() => changeQty(i.key, -1)}>−</button>
                  <span>{i.qty}</span>
                  <button type="button" aria-label="Oshirish" onClick={() => changeQty(i.key, 1)}>+</button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-drawer__foot">
          <div className="cart-total"><span>Jami:</span><strong>{money(cartTotal)}</strong></div>
          <button type="button" className="btn btn--accent btn--full" onClick={() => showToast('Buyurtma qabul qilindi! Operator bog‘lanadi.')}>Buyurtma berish →</button>
          <button type="button" className="btn btn--outline btn--full" onClick={() => setCartOpen(false)}>Xaridni davom ettirish</button>
        </div>
      </aside>

      <div className={`toast${toast ? ' is-visible' : ''}`}>{toast}</div>

      <footer className="footer">
        <div className="container footer__grid">
          <div className="footer__brand">
            <a href="#top" className="logo"><Logo footer /></a>
            <p>Uy va oshxona uchun zamonaviy maishiy texnika — rasmiy kafolat, qulay narx va tez yetkazib berish.</p>
            <div className="footer__pay">💳 UzCard &nbsp;•&nbsp; Humo &nbsp;•&nbsp; Muddatli to‘lov &nbsp;•&nbsp; Naqd</div>
          </div>
          <div>
            <h4>Katalog</h4>
            <a href="#products">Muzlatgichlar</a>
            <a href="#products">Kir yuvish mashinalari</a>
            <a href="#products">Konditsionerlar</a>
            <a href="#products">Oshxona texnikasi</a>
          </div>
          <div>
            <h4>Xaridorlarga</h4>
            <a href="#products">Savat</a>
            <a href="#products">Buyurtma berish</a>
            <a href="#about">Yetkazib berish</a>
            <a href="#about">Kafolat shartlari</a>
          </div>
          <div>
            <h4>Bog‘lanish</h4>
            <a href="tel:+998901234567">☎ +998 90 123 45 67</a>
            <a href="mailto:info@texnouy.uz">✉ info@texnouy.uz</a>
            <p>Toshkent sh., Bunyodkor shoh ko‘chasi, 45</p>
          </div>
        </div>
        <div className="container footer__bottom">© 2026 TEXNOUY.UZ — Maishiy texnika do‘koni. Barcha huquqlar himoyalangan.</div>
      </footer>
    </>
  )
}

export default App
