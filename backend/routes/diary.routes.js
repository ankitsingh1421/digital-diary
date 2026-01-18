const express = require('express');
const Diary = require('../models/Diary');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all diaries
router.get('/', authenticateToken, async (req, res) => {
  const diaries = await Diary.find({ userId: req.userId }).sort({ date: -1 });
  res.json(diaries);
});

// Get one diary
router.get('/:id', authenticateToken, async (req, res) => {
  const diary = await Diary.findOne({ _id: req.params.id, userId: req.userId });
  if (!diary) return res.status(404).json({ error: 'Not found' });
  res.json(diary);
});

// Create diary
router.post('/', authenticateToken, async (req, res) => {
  const diary = await Diary.create({ ...req.body, userId: req.userId });
  res.status(201).json(diary);
});

// Update diary
router.put('/:id', authenticateToken, async (req, res) => {
  const diary = await Diary.findOneAndUpdate(
    { _id: req.params.id, userId: req.userId },
    { ...req.body, updatedAt: new Date() },
    { new: true }
  );

  if (!diary) return res.status(404).json({ error: 'Not found' });
  res.json(diary);
});

// Delete diary
router.delete('/:id', authenticateToken, async (req, res) => {
  await Diary.findOneAndDelete({ _id: req.params.id, userId: req.userId });
  res.json({ message: 'Diary deleted' });
});

module.exports = router;
