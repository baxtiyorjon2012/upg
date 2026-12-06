function Header({ cartCount, search, onSearchChange }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="logo">KOMPY<span>.UZ</span></div>

        <nav className="nav">
          <a href="#home">Bosh sahifa</a>
          <a href="#products">Mahsulotlar</a>
          <a href="#contact">Aloqa</a>
        </nav>

        <div className="header__right">
          <input
            className="search-input"
            type="search"
            placeholder="Qidiruv..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            aria-label="Mahsulot qidirish"
          />
          <div className="cart-badge" aria-label="Savatdagi mahsulotlar soni">
            <span className="cart-badge__icon">🛒</span>
            <span className="cart-badge__count">{cartCount}</span>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
