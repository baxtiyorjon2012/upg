import Header from './components/Header.jsx'
import Banner from './components/Banner.jsx'
import Kartochka from './components/Kartochka.jsx'
import Footer from './components/Footer.jsx'
import products from './data/products.json'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <Banner />

      <main className="products" id="products">
        <div className="container">
          <h2 className="products__title">Mahsulotlar</h2>
          <p className="products__text">Quyidagi mahsulotlar JSON fayldan olinadi.</p>

          <div className="products__grid">
            {products.map((item) => (
              <Kartochka key={item.id} mahsulot={item} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default App
