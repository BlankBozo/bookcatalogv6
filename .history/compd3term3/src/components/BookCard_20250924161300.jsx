
function BookCard({ imageSrc, title, price, detailsUrl, isSelected, onSelect, onRemove }) {
  const handleCardClick = () => {
    onSelect()
  }

  const handleRemoveClick = (e) => {
    e.stopPropagation()
    onRemove()
  }

  return (
    <div 
      className={`book-card ${isSelected ? 'selected' : ''}`}
      onClick={handleCardClick}
    >
      <button 
        className="remove-button"
        onClick={handleRemoveClick}
        aria-label="Remove book"
        title="Remove book"
      >
        ×
      </button>
      <img src={imageSrc} alt={title} className="book-image" />
      <div className="book-info">
        <div className="book-title" title={title}>{title}</div>
        <div className="book-price" title={price}>{price}</div>
        <a href={detailsUrl} target="_blank" rel="noopener noreferrer" className="book-details-anchor">Learn more</a>
      </div>
    </div>
  )
}

export default BookCard


