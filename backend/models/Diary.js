const mongoose = require('mongoose');

const diarySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: { type: String, default: 'Untitled' },
  content: { type: String, default: '' },
  date: { type: Date, default: Date.now },
  styles: {
    fontSize: { type: String, default: '16px' },
    fontFamily: { type: String, default: 'Georgia' },
    color: { type: String, default: '#1a1a1a' },
    textAlign: { type: String, default: 'left' },
    fontWeight: { type: String, default: 'normal' },
    fontStyle: { type: String, default: 'normal' },
    textDecoration: { type: String, default: 'none' }
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Diary', diarySchema);
