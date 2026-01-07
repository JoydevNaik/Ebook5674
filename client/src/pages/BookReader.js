import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import './BookReader.css';

const BookReader = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inLibrary, setInLibrary] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  useEffect(() => {
    fetchBook();
    if (user) {
      checkLibrary();
    }
  }, [id, user]);

  const fetchBook = async () => {
    try {
      const res = await axios.get(`/api/books/${id}`);
      setBook(res.data);
    } catch (error) {
      console.error('Error fetching book:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkLibrary = async () => {
    try {
      const res = await axios.get('/api/library');
      const bookIds = res.data.map(b => b._id);
      setInLibrary(bookIds.includes(id));
    } catch (error) {
      console.error('Error checking library:', error);
    }
  };

  const toggleLibrary = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      if (inLibrary) {
        await axios.delete(`/api/library/${id}`);
      } else {
        await axios.post(`/api/library/${id}`);
      }
      setInLibrary(!inLibrary);
    } catch (error) {
      console.error('Error updating library:', error);
    }
  };

  if (loading) {
    return <div className="loading">Loading book...</div>;
  }

  if (!book) {
    return <div className="error">Book not found</div>;
  }

  return (
    <div className="book-reader">
      <div className="reader-header">
        <div className="container">
          <button onClick={() => navigate(-1)} className="btn btn-secondary">
            ← Back
          </button>
          <div className="reader-controls">
            <label>
              Font Size:
              <select value={fontSize} onChange={(e) => setFontSize(Number(e.target.value))}>
                <option value={12}>12px</option>
                <option value={14}>14px</option>
                <option value={16}>16px</option>
                <option value={18}>18px</option>
                <option value={20}>20px</option>
                <option value={22}>22px</option>
              </select>
            </label>
            {user && (
              <button
                onClick={toggleLibrary}
                className={`btn ${inLibrary ? 'btn-danger' : 'btn-success'}`}
              >
                {inLibrary ? 'Remove from Library' : 'Add to Library'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="reader-content" style={{ fontSize: `${fontSize}px` }}>
        <div className="container">
          <div className="book-header">
            <img src={book.coverImage} alt={book.title} />
            <div className="book-meta">
              <h1>{book.title}</h1>
              <p className="author">by {book.author}</p>
              <p className="category">{book.category}</p>
              {book.publishedYear && <p>Published: {book.publishedYear}</p>}
            </div>
          </div>

          <div className="book-description">
            <h2>Description</h2>
            <p>{book.description}</p>
          </div>

          <div className="book-text">
            <h2>Content</h2>
            <div className="content-text">
              {book.content.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookReader;




