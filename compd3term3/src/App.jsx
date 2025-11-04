import { useState, useEffect } from 'react'
import './App.css'
import BookCard from './components/BookCard'
import AddBookModal from './components/AddBookModal'
import LoanManagement from './components/LoanManagement'
import booksData from '../data/books.json'

function App() {
  // Start with empty books array - no books displayed initially
  const [books, setBooks] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingBook, setEditingBook] = useState(null)
  const [selectedAuthor, setSelectedAuthor] = useState('')
  const [currentView, setCurrentView] = useState('books') // 'books' or 'loans'
  const [loans, setLoans] = useState([])

  // Load books and loans from localStorage on mount
  useEffect(() => {
    const savedBooks = localStorage.getItem('bookCatalog')
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks))
    }
    const savedLoans = localStorage.getItem('bookLoans')
    if (savedLoans) {
      setLoans(JSON.parse(savedLoans))
    }
  }, [])

  // Save books to localStorage whenever books change
  useEffect(() => {
    localStorage.setItem('bookCatalog', JSON.stringify(books))
  }, [books])

  // Save loans to localStorage whenever loans change
  useEffect(() => {
    localStorage.setItem('bookLoans', JSON.stringify(loans))
  }, [loans])

  // Get unique authors for filter dropdown
  const uniqueAuthors = [...new Set(books.map(book => book.author))].sort()

  // Filter books based on selected author
  const filteredBooks = selectedAuthor 
    ? books.filter(book => book.author === selectedAuthor)
    : books

  const handleAddBook = () => {
    setEditingBook(null)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setEditingBook(null)
  }

  const handleSubmitBook = (bookData) => {
    if (editingBook) {
      // Update existing book
      setBooks(prev => prev.map(book => 
        book.isbn13 === editingBook.isbn13 
          ? { ...bookData, isbn13: editingBook.isbn13, selected: false }
          : book
      ))
    } else {
      // Add new book
      const newBook = {
        ...bookData,
        selected: false,
        isbn13: Date.now().toString() // Generate a simple ID for new books
      }
      setBooks(prev => [...prev, newBook])
    }
  }

  const handleBookSelect = (isbn13) => {
    setBooks(prev => prev.map(book => ({
      ...book,
      selected: book.isbn13 === isbn13 ? !book.selected : false
    })))
  }

  const handleDeleteSelected = () => {
    setBooks(prev => prev.filter(book => !book.selected))
  }

  const handleUpdateSelected = () => {
    const selectedBook = books.find(book => book.selected)
    if (selectedBook) {
      setEditingBook(selectedBook)
      setIsModalOpen(true)
    }
  }

  const handleAddLoan = (loanData) => {
    setLoans(prev => [...prev, loanData])
  }

  const handleSwitchView = () => {
    setCurrentView(currentView === 'books' ? 'loans' : 'books')
  }

  // Check if a book is on loan
  const isBookOnLoan = (isbn13) => {
    return loans.some(loan => loan.bookIsbn === isbn13)
  }

  return (
    <div className="app-shell">
      {currentView === 'books' && (
        <header className="app-header">
          <h1 className="app-title">Donald's Book Catalog</h1>
          <div className="header-left">
            <select 
              value={selectedAuthor} 
              onChange={(e) => setSelectedAuthor(e.target.value)}
              className="author-filter"
            >
              <option value="">All Authors</option>
              {uniqueAuthors.map(author => (
                <option key={author} value={author}>{author}</option>
              ))}
            </select>
          </div>
          <div className="header-right">
            <button 
              className="switch-view-button-header"
              onClick={handleSwitchView}
            >
              Loan Management
            </button>
          </div>
        </header>
      )}

      <main className="content">
        {currentView === 'books' ? (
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
              <button 
                className="action-button update-button" 
                aria-label="Update selected book"
                onClick={handleUpdateSelected}
              >
                EDIT
              </button>
              <button 
                className="action-button delete-button" 
                aria-label="Delete selected book"
                onClick={handleDeleteSelected}
              >
                DELETE
              </button>
            </div>
            <div className="book-grid">
              {filteredBooks.map((b) => (
                <BookCard
                  key={b.isbn13}
                  imageSrc={b.image}
                  title={b.title}
                  author={b.author}
                  price={b.price}
                  detailsUrl={b.url}
                  isSelected={b.selected}
                  onSelect={() => handleBookSelect(b.isbn13)}
                  isOnLoan={isBookOnLoan(b.isbn13)}
                />
              ))}
            </div>
          </div>
        ) : (
          <LoanManagement
            books={books}
            loans={loans}
            onAddLoan={handleAddLoan}
            onSwitchView={handleSwitchView}
          />
        )}
      </main>

      <footer className="app-footer">
        <small>© {new Date().getFullYear()} Donald's Book Catalog. No rights reserved.</small>
      </footer>

      <AddBookModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmitBook}
        editingBook={editingBook}
      />
    </div>
  )
}

export default App
