import { useState } from 'react'
import './LoanManagement.css'

function LoanManagement({ books, loans, onAddLoan, onSwitchView }) {
  const [formData, setFormData] = useState({
    borrower: '',
    bookIsbn: '',
    loanPeriod: 1
  })

  // Get available books (not on loan)
  const availableBooks = books.filter(book => {
    return !loans.some(loan => loan.bookIsbn === book.isbn13)
  })

  // Get all loaned books with their details
  const loanedBooksWithDetails = loans.map(loan => {
    const book = books.find(b => b.isbn13 === loan.bookIsbn)
    return {
      ...loan,
      bookTitle: book ? book.title : 'Unknown Book',
      bookAuthor: book ? book.author : 'Unknown Author'
    }
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'loanPeriod' ? parseInt(value) : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.borrower.trim() && formData.bookIsbn && formData.loanPeriod >= 1 && formData.loanPeriod <= 4) {
      onAddLoan({
        borrower: formData.borrower.trim(),
        bookIsbn: formData.bookIsbn,
        loanPeriod: formData.loanPeriod,
        loanDate: new Date().toISOString()
      })
      setFormData({
        borrower: '',
        bookIsbn: '',
        loanPeriod: 1
      })
    }
  }

  const calculateDueDate = (loanDate, loanPeriod) => {
    const date = new Date(loanDate)
    date.setDate(date.getDate() + (loanPeriod * 7))
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    })
  }

  const allBooksLoaned = availableBooks.length === 0 && books.length > 0

  return (
    <div className="loan-management">
      <div className="loan-header">
        <h2>Loan Management System</h2>
        <button 
          className="switch-view-button"
          onClick={onSwitchView}
        >
          Back to Book Listing
        </button>
      </div>

      <div className="loan-content">
        {/* Loan Form */}
        <div className="loan-form-section">
          {allBooksLoaned ? (
            <div className="all-books-loaned-message">
              <p>All books have been borrowed.</p>
              <p>No books are available for loan at this time.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="loan-form">
              <h3>Create New Loan</h3>
              
              <div className="form-group">
                <label htmlFor="borrower">Borrower Name *</label>
                <input
                  type="text"
                  id="borrower"
                  name="borrower"
                  value={formData.borrower}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter borrower's name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="bookIsbn">Select Book *</label>
                <select
                  id="bookIsbn"
                  name="bookIsbn"
                  value={formData.bookIsbn}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Choose a book...</option>
                  {availableBooks.map(book => (
                    <option key={book.isbn13} value={book.isbn13}>
                      {book.title} by {book.author}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="loanPeriod">Loan Period (weeks) *</label>
                <input
                  type="number"
                  id="loanPeriod"
                  name="loanPeriod"
                  value={formData.loanPeriod}
                  onChange={handleInputChange}
                  min="1"
                  max="4"
                  required
                />
                <small>Between 1 and 4 weeks</small>
              </div>

              <button type="submit" className="btn-submit-loan">
                Create Loan
              </button>
            </form>
          )}
        </div>

        {/* Loaned Books List */}
        <div className="loaned-books-section">
          <h3>Loaned Books</h3>
          {loanedBooksWithDetails.length === 0 ? (
            <p className="no-loans-message">No books are currently on loan.</p>
          ) : (
            <div className="loaned-books-list">
              {loanedBooksWithDetails.map((loan, index) => (
                <div key={`${loan.bookIsbn}-${index}`} className="loaned-book-item">
                  <div className="loaned-book-info">
                    <div className="loaned-book-title">{loan.bookTitle}</div>
                    <div className="loaned-book-details">
                      <span className="detail-label">Borrower:</span>
                      <span className="detail-value">{loan.borrower}</span>
                    </div>
                    <div className="loaned-book-details">
                      <span className="detail-label">Due Date:</span>
                      <span className="detail-value">{calculateDueDate(loan.loanDate, loan.loanPeriod)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LoanManagement

