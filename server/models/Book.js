const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  author: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['Fiction', 'Non-Fiction', 'Science', 'Technology', 'History', 'Biography', 'Self-Help', 'Other']
  },
  coverImage: {
    type: String,
    default: 'https://via.placeholder.com/300x400?text=Book+Cover'
  },
  content: {
    type: String,
    required: true
  },
  pages: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5
  },
  publishedYear: {
    type: Number
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Book', bookSchema);




