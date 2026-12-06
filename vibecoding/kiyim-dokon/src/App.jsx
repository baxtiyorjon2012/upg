import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Banner from './components/Banner.jsx'
import Toifalar from './components/Toifalar.jsx'
import Kartochka from './components/Kartochka.jsx'
import Footer from './components/Footer.jsx'
import products from './data/products.json'
import './App.css'

const CART_KEY = 'kiyim-cart'

function App() {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })
  const [search, setSearch] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Hammasi')

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const categories = useMemo(() => ['Hammasi', ...new Set(products.map((p) => p.toifa))], [])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      const byCategory = selectedCategory === 'Hammasi' || p.toifa === selectedCategory
      const bySearch = p.nomi.toLowerCase().includes(q)
      return byCategory && bySearch
    })
  }, [search, selectedCategory])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  function addToCart(product) {
    setCart((prev) => {
      const found = prev.find((i) => i.id === product.id)
      if (found) {
        return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
      }
      return [...prev, { id: product.id, nomi: product.nomi, qty: 1 }]
    })
  }

  return (
    <div className="app">
      <Header cartCount={cartCount} search={search} onSearchChange={setSearch} />
      <Banner
        sarlavha="Kundalik kiyimlar — oddiy va qulay"
        matn="Yangi kolleksiyadagi futbolka, hudi, shim va aksessuarlarni ko'ring."
      />

      <main className="products">
        <div className="container">
          <div className="products__top">
            <div>
              <h2>Mahsulotlar</h2>
              <p className="muted">Qidiruv va toifa filtri birga ishlaydi.</p>
            </div>
            <div className="cart-note">Savat: <strong>{cartCount}</strong> ta</div>
          </div>

          <Toifalar toifalar={categories} tanlangan={selectedCategory} onSelect={setSelectedCategory} />

          {filtered.length === 0 ? (
            <p className="empty">Mahsulot topilmadi.</p>
          ) : (
            <div className="grid">
              {filtered.map((item) => (
                <Kartochka key={item.id} mahsulot={item} onAdd={addToCart} />
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
