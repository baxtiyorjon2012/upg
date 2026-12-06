function Toifalar({ toifalar, tanlangan, onSelect }) {
  return (
    <div className="filters">
      {toifalar.map((toifa) => (
        <button
          key={toifa}
          type="button"
          className={`filter-btn ${tanlangan === toifa ? 'active' : ''}`}
          onClick={() => onSelect(toifa)}
        >
          {toifa}
        </button>
      ))}
    </div>
  )
}

export default Toifalar
