import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './Home.css';

const Home = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get('/api/books');
      setBooks(res.data.slice(0, 6));
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <div className="hero">
        <div className="container">
          <h1>Welcome to EBook Website</h1>
          <p>Discover and read thousands of books online</p>
          <Link to="/books" className="btn btn-primary">
            Browse Books
          </Link>
        </div>
      </div>

      <div className="container">
        <h2 className="section-title">Featured Books</h2>
        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="grid">
            {books.map(book => (
              <div key={book._id} className="book-card">
                <img src={book.coverImage} alt={book.title} />
                <div className="book-info">
                  <h3>{book.title}</h3>
                  <p className="author">by {book.author}</p>
                  <p className="category">{book.category}</p>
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

export default Home;




