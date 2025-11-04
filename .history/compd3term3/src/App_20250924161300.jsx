import { useState } from 'react'
import './App.css'
import BookCard from './components/BookCard'
import AddBookModal from './components/AddBookModal'
import booksData from '../data/books.json'

function App() {
  const [books, setBooks] = useState(booksData)
  const [selectedBooks, setSelectedBooks] = useState(new Set())
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleAddBook = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleSubmitBook = (bookData) => {
    // For now, just close the modal
    // In the future, this would add the book to the list
    console.log('New book data:', bookData)
  }

  const handleBookSelect = (isbn13) => {
    setSelectedBooks(prev => {
      const newSelected = new Set(prev)
      if (newSelected.has(isbn13)) {
        newSelected.delete(isbn13)
      } else {
        newSelected.add(isbn13)
      }
      return newSelected
    })
  }

  const handleBookRemove = (isbn13) => {
    setBooks(prev => prev.filter(book => book.isbn13 !== isbn13))
    setSelectedBooks(prev => {
      const newSelected = new Set(prev)
      newSelected.delete(isbn13)
      return newSelected
    })
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Donald's Book Catalog</h1>
      </header>

      <main className="content">
        <div className="main-layout">
          <div className="add-button-column">
            <button 
              className="book-card add-card" 
              aria-label="Add a new book"
              onClick={handleAddBook}
            >
              <span className="add-symbol">+</span>
              <span className="add-text">Add</span>
            </button>
          </div>
          <div className="book-grid">
            {books.map((b) => (
              <BookCard
                key={b.isbn13}
                imageSrc={b.image}
                title={b.title}
                price={b.price}
                detailsUrl={b.url}
                isSelected={selectedBooks.has(b.isbn13)}
                onSelect={() => handleBookSelect(b.isbn13)}
                onRemove={() => handleBookRemove(b.isbn13)}
              />
            ))}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} Donald's Book Catalog. No rights reserved.</small>
      </footer>

      <AddBookModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitBook}
      />
    </div>
  )
}

export default App
