function Banner({ sarlavha, matn }) {
  return (
    <section className="banner">
      <div className="container">
        <p className="banner__label">Yangi kolleksiya</p>
        <h1>{sarlavha}</h1>
        <p className="banner__text">{matn}</p>
      </div>
    </section>
  )
}

export default Banner
