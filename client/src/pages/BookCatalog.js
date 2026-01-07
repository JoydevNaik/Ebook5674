import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './BookCatalog.css';

const BookCatalog = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    fetchBooks();
  }, [category, searchTerm]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = {};
      if (category) params.category = category;
      if (searchTerm) params.search = searchTerm;
      
      const res = await axios.get('/api/books', { params });
      setBooks(res.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Self-Help', 'Other'];

  return (
    <div className="book-catalog">
      <div className="container">
        <h1>Book Catalog</h1>
        
        <div className="filters">
          <input
            type="text"
            placeholder="Search books..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading books...</div>
        ) : books.length === 0 ? (
          <div className="no-books">No books found</div>
        ) : (
          <div className="grid">
            {books.map(book => (
              <div key={book._id} className="book-card">
                <img src={book.coverImage} alt={book.title} />
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="author">by {book.author}</p>
                  <p className="category">{book.category}</p>
                  <p className="description">{book.description.substring(0, 100)}...</p>
                  <Link to={`/book/${book._id}`} className="btn btn-primary">
                    Read Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookCatalog;




