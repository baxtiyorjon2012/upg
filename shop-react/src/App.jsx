import { useEffect, useMemo, useState } from 'react'
import Header from './components/Header.jsx'
import Banner from './components/Banner.jsx'
import Kartochka from './components/Kartochka.jsx'
import Footer from './components/Footer.jsx'
import products from './data/products.json'
import './App.css'

const CART_KEY = 'shop-cart'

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
  const [category, setCategory] = useState('Hammasi')

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart))
  }, [cart])

  const categories = useMemo(() => {
    return ['Hammasi', ...new Set(products.map((item) => item.kategoriya))]
  }, [])

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((item) => {
      const matchCategory = category === 'Hammasi' || item.kategoriya === category
      const matchSearch = item.nomi.toLowerCase().includes(q)
      return matchCategory && matchSearch
    })
  }, [search, category])

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  function addToCart(product) {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id)
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        )
      }
      return [...prev, { id: product.id, nomi: product.nomi, narx: product.narx, qty: 1 }]
    })
  }

  return (
    <div className="app">
      <Header cartCount={cartCount} search={search} onSearchChange={setSearch} />
      <Banner />

      <main className="products" id="products">
        <div className="container">
          <div className="products__head">
            <div>
              <h2 className="products__title">Mahsulotlar</h2>
              <p className="products__text">Qidiruv va toifa filtri birga ishlaydi.</p>
            </div>
            <div className="cart-info" aria-label="Savat">
              Savat: <strong>{cartCount}</strong> ta
            </div>
          </div>

          <div className="filters">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`filter-btn ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <p className="empty">Mahsulot topilmadi.</p>
          ) : (
            <div className="products__grid">
              {filteredProducts.map((item) => (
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
