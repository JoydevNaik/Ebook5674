import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './Library.css';

const Library = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchLibrary();
  }, [user, navigate]);

  const fetchLibrary = async () => {
    try {
      const res = await axios.get('/api/library');
      setBooks(res.data);
    } catch (error) {
      console.error('Error fetching library:', error);
    } finally {
      setLoading(false);
    }
  };

  const removeFromLibrary = async (bookId) => {
    try {
      await axios.delete(`/api/library/${bookId}`);
      setBooks(books.filter(book => book._id !== bookId));
    } catch (error) {
      console.error('Error removing book:', error);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="library">
      <div className="container">
        <h1>My Library</h1>
        {loading ? (
          <div className="loading">Loading your library...</div>
        ) : books.length === 0 ? (
          <div className="empty-library">
            <p>Your library is empty</p>
            <Link to="/books" className="btn btn-primary">
              Browse Books
            </Link>
          </div>
        ) : (
          <div className="grid">
            {books.map(book => (
              <div key={book._id} className="book-card">
                <img src={book.coverImage} alt={book.title} />
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="author">by {book.author}</p>
                  <p className="category">{book.category}</p>
                  <div className="book-actions">
                    <Link to={`/book/${book._id}`} className="btn btn-primary">
                      Read
                    </Link>
                    <button
                      onClick={() => removeFromLibrary(book._id)}
                      className="btn btn-danger"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Library;




