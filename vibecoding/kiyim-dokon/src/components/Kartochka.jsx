function Kartochka({ mahsulot, onAdd }) {
  return (
    <article className="card">
      <img className="card__img" src={mahsulot.rasm} alt={mahsulot.nomi} />
      <div className="card__body">
        <p className="card__category">{mahsulot.toifa}</p>
        <h3 className="card__title">{mahsulot.nomi}</h3>
        <p className="card__desc">{mahsulot.tavsif}</p>
        <p className="card__price">{mahsulot.narx.toLocaleString('uz-UZ')} so'm</p>
        <button className="card__btn" type="button" onClick={() => onAdd(mahsulot)}>
          Savatga qo'shish
        </button>
      </div>
    </article>
  )
}

export default Kartochka
