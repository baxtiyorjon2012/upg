function Header({ cartCount, search, onSearchChange }) {
  return (
    <header className="header">
      <div className="container header__inner">
        <div className="logo">KIYIM<span>DOKON</span></div>
        <div className="header__right">
          <input
            className="search"
            type="search"
            placeholder="Mahsulot qidirish..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          <div className="cart">Savat: <strong>{cartCount}</strong></div>
        </div>
      </div>
    </header>
  )
}

export default Header
