const mongoose = require('mongoose');

const entrySchema = new mongoose.Schema({
  mood: {
    type: String,
    enum: ['happy', 'sad', 'neutral', 'angry', 'excited', null],
    default: null,
  },
  sentimentScore: {
    type: Number,
    min: -1,
    max: 1,
    default: null,
  },
  summary: {
    type: String,
    default: null,
  },
  analysisPending: {
    type: Boolean,
    default: true,
  },
  analysisError: {
    type: Boolean,
    default: false,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  tags: [
    {
      type: String,
      trim: true,
    },
  ],
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

// Indexes for performance
entrySchema.index({ userId: 1, createdAt: -1 });
entrySchema.index({ tags: 1 });
entrySchema.index({ title: 'text', content: 'text' });

// Update the `updatedAt` field before saving
entrySchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('Entry', entrySchema);