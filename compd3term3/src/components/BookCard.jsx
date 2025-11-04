
function BookCard({ imageSrc, title, author, price, detailsUrl, isSelected, onSelect, isOnLoan }) {
  const handleCardClick = () => {
    onSelect()
  }

  const handleImageError = (e) => {
    // Replace with a placeholder image when the original fails to load
    e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDIwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjRjZGNkY2Ii8+CjxwYXRoIGQ9Ik0xMDAgMTIwSDgwVjE4MEgxMjBWMTIwWiIgZmlsbD0iI0NDQ0NDQyIvPgo8cGF0aCBkPSJNODAgMTQwSDEyMFYxNjBIODBWMTQwWiIgZmlsbD0iI0NDQ0NDQyIvPgo8dGV4dCB4PSIxMDAiIHk9IjIwMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE0IiBmaWxsPSIjOTk5OTk5IiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5JbWFnZSBub3QgZm91bmQ8L3RleHQ+Cjwvc3ZnPgo='
    e.target.alt = 'Image not available'
  }

  return (
    <div 
      className={`book-card ${isSelected ? 'selected' : ''} ${isOnLoan ? 'on-loan' : ''}`}
      onClick={handleCardClick}
    >
      {isOnLoan && (
        <div className="loan-badge">On Loan</div>
      )}
      <img 
        src={imageSrc} 
        alt={title} 
        className="book-image" 
        onError={handleImageError}
      />
      <div className="book-info">
        <div className="book-title" title={title}>{title}</div>
        <div className="book-author" title={author}>{author}</div>
        <div className="book-price" title={price}>{price}</div>
        <a href={detailsUrl} target="_blank" rel="noopener noreferrer" className="book-details-anchor">Learn more</a>
      </div>
    </div>
  )
}

export default BookCard


