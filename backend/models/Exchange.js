import mongoose from 'mongoose';

const exchangeSchema = new mongoose.Schema({
  book: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Book',
    required: true
  },
  requester: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  type: {
    type: String,
    enum: ['lend', 'swap', 'give'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'completed', 'cancelled'],
    default: 'pending'
  },
  startDate: {
    type: Date
  },
  endDate: {
    type: Date
  },
  lenderRating: {
    type: Number,
    min: 1,
    max: 5
  },
  borrowerRating: {
    type: Number,
    min: 1,
    max: 5
  },
  lenderComment: {
    type: String
  },
  borrowerComment: {
    type: String
  },
  // Detailed ratings
  lenderDetailedRating: {
    communication: { type: Number, min: 1, max: 5 },
    punctuality: { type: Number, min: 1, max: 5 },
    bookCondition: { type: Number, min: 1, max: 5 },
    overallExperience: { type: Number, min: 1, max: 5 }
  },
  borrowerDetailedRating: {
    communication: { type: Number, min: 1, max: 5 },
    punctuality: { type: Number, min: 1, max: 5 },
    bookCondition: { type: Number, min: 1, max: 5 },
    overallExperience: { type: Number, min: 1, max: 5 }
  },
  // Rating timestamps
  lenderRatedAt: {
    type: Date
  },
  borrowerRatedAt: {
    type: Date
  }
}, {
  timestamps: true
});

export default mongoose.model('Exchange', exchangeSchema);
