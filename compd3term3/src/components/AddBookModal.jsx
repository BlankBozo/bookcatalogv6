import { useState, useEffect } from 'react'
import './AddBookModal.css'

function AddBookModal({ isOpen, onClose, onSubmit, editingBook }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    price: '',
    image: '',
    url: ''
  })

  // Update form data when editingBook changes
  useEffect(() => {
    if (editingBook) {
      setFormData({
        title: editingBook.title || '',
        author: editingBook.author || '',
        price: editingBook.price || '',
        image: editingBook.image || '',
        url: editingBook.url || ''
      })
    } else {
      setFormData({
        title: '',
        author: '',
        price: '',
        image: '',
        url: ''
      })
    }
  }, [editingBook])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(formData)
    setFormData({
      title: '',
      author: '',
      price: '',
      image: '',
      url: ''
    })
    onClose()
  }

  const handleClose = () => {
    setFormData({
      title: '',
      author: '',
      price: '',
      image: '',
      url: ''
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="modal-overlay" onClick={handleClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{editingBook ? 'Edit Book' : 'Add New Book'}</h2>
          <button className="modal-close" onClick={handleClose}>&times;</button>
        </div>
        
        <form onSubmit={handleSubmit} className="book-form">
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="price">Price *</label>
            <input
              type="text"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleInputChange}
              required
              placeholder="$19.99"
            />
          </div>

          <div className="form-group">
            <label htmlFor="image">Book Cover Image URL *</label>
            <input
              type="url"
              id="image"
              name="image"
              value={formData.image}
              onChange={handleInputChange}
              required
              placeholder="https://example.com/book-cover.jpg"
            />
          </div>

          <div className="form-group">
            <label htmlFor="url">Book Details URL *</label>
            <input
              type="url"
              id="url"
              name="url"
              value={formData.url}
              onChange={handleInputChange}
              required
              placeholder="https://example.com/book-details"
            />
          </div>

          <div className="form-actions">
            <button type="button" onClick={handleClose} className="btn-cancel">
              Cancel
            </button>
            <button type="submit" className="btn-submit">
              {editingBook ? 'Update Book' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default AddBookModal
