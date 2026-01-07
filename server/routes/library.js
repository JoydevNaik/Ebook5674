const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// Get user's library
router.get('/', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('library');
    res.json(user.library);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add book to library
router.post('/:bookId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    
    if (user.library.includes(req.params.bookId)) {
      return res.status(400).json({ message: 'Book already in library' });
    }

    user.library.push(req.params.bookId);
    await user.save();
    
    const updatedUser = await User.findById(req.user._id).populate('library');
    res.json(updatedUser.library);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Remove book from library
router.delete('/:bookId', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    user.library = user.library.filter(
      bookId => bookId.toString() !== req.params.bookId
    );
    await user.save();
    
    const updatedUser = await User.findById(req.user._id).populate('library');
    res.json(updatedUser.library);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;




