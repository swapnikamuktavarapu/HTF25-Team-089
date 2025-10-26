import express from 'express';
import Exchange from '../models/Exchange.js';
import Book from '../models/Book.js';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Create exchange request
router.post('/', protect, async (req, res) => {
  try {
    const { bookId, type, startDate, endDate } = req.body;

    const book = await Book.findById(bookId);
    if (!book) {
      return res.status(404).json({ message: 'Book not found' });
    }

    if (book.owner.toString() === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot request your own book' });
    }

    const exchange = await Exchange.create({
      book: bookId,
      requester: req.user._id,
      owner: book.owner,
      type: type || book.exchangeType,
      startDate,
      endDate,
      status: 'pending'
    });

    book.status = 'pending';
    book.interestedUsers.push(req.user._id);
    await book.save();

    res.status(201).json(exchange);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all exchanges for user
router.get('/my-exchanges', protect, async (req, res) => {
  try {
    const exchanges = await Exchange.find({
      $or: [
        { requester: req.user._id },
        { owner: req.user._id }
      ]
    })
      .populate('book')
      .populate('requester', 'name email')
      .populate('owner', 'name email')
      .sort({ createdAt: -1 });

    res.json(exchanges);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update exchange status (approve/reject/complete/cancel)
router.put('/:id/status', protect, async (req, res) => {
  try {
    const { status } = req.body;
    const exchange = await Exchange.findById(req.params.id);

    if (!exchange) {
      return res.status(404).json({ message: 'Exchange not found' });
    }

    // Check if user is owner or requester
    if (exchange.owner.toString() !== req.user._id.toString() &&
        exchange.requester.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    exchange.status = status;
    
    if (status === 'completed') {
      exchange.endDate = new Date();
    }

    await exchange.save();

    // Update book status
    if (status === 'approved' || status === 'completed') {
      await Book.findByIdAndUpdate(exchange.book, { status });
    }

    res.json(exchange);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add rating and comment
router.put('/:id/rate', protect, async (req, res) => {
  try {
    const { rating, comment, aspects, userRole } = req.body;
    const exchange = await Exchange.findById(req.params.id);

    if (!exchange) {
      return res.status(404).json({ message: 'Exchange not found' });
    }

    if (exchange.status !== 'completed') {
      return res.status(400).json({ message: 'Can only rate completed exchanges' });
    }

    const isRequester = exchange.requester.toString() === req.user._id.toString();
    const isOwner = exchange.owner.toString() === req.user._id.toString();

    if (!isRequester && !isOwner) {
      return res.status(401).json({ message: 'Not authorized' });
    }

    if (isRequester) {
      exchange.borrowerRating = rating;
      exchange.borrowerComment = comment;
      exchange.borrowerDetailedRating = aspects;
      exchange.borrowerRatedAt = new Date();
    } else if (isOwner) {
      exchange.lenderRating = rating;
      exchange.lenderComment = comment;
      exchange.lenderDetailedRating = aspects;
      exchange.lenderRatedAt = new Date();
    }

    await exchange.save();

    // Update user rating with detailed aspects
    if (rating && aspects) {
      const targetUserId = isRequester ? exchange.owner : exchange.requester;
      await updateUserDetailedRating(targetUserId, rating, aspects);
    }

    res.json(exchange);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Helper function to update user rating with detailed aspects
async function updateUserDetailedRating(userId, rating, aspects) {
  const user = await User.findById(userId);
  
  if (!user) return;

  const totalRating = user.rating * user.ratingCount + rating;
  user.ratingCount += 1;
  user.rating = totalRating / user.ratingCount;
  
  // Store detailed rating aspects if not exists
  if (!user.detailedRatings) {
    user.detailedRatings = {
      communication: [],
      punctuality: [],
      bookCondition: [],
      overallExperience: []
    };
  }

  // Add new detailed ratings
  Object.keys(aspects).forEach(aspect => {
    if (user.detailedRatings[aspect]) {
      user.detailedRatings[aspect].push(aspects[aspect]);
    }
  });
  
  await user.save();
}

// Legacy helper function (kept for backward compatibility)
async function updateUserRating(lenderId, borrowerId, rating, isBorrowerRating) {
  const userId = isBorrowerRating ? lenderId : borrowerId;
  const user = await User.findById(userId);
  
  const totalRating = user.rating * user.ratingCount + rating;
  user.ratingCount += 1;
  user.rating = totalRating / user.ratingCount;
  
  await user.save();
}

export default router;
