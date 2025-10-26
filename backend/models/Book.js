import mongoose from 'mongoose';

const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  author: {
    type: String,
    required: true
  },
  isbn: {
    type: String
  },
  genre: {
    type: [String],
    required: true
  },
  description: {
    type: String
  },
  condition: {
    type: String,
    enum: ['excellent', 'good', 'fair', 'poor'],
    default: 'good'
  },
  exchangeType: {
    type: String,
    enum: ['lend', 'swap', 'give'],
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  status: {
    type: String,
    enum: ['available', 'pending', 'completed'],
    default: 'available'
  },
  location: {
    city: String,
    state: String,
    country: String,
    latitude: Number,
    longitude: Number
  },
  interestedUsers: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  // Lend-specific fields
  lendAmount: {
    type: Number
  },
  contactDetails: {
    email: String,
    phone: String,
    whatsapp: String
  }
}, {
  timestamps: true
});

export default mongoose.model('Book', bookSchema);
