import express from 'express';
import Url from '../models/Url.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Get analytics for all URLs (admin only)
router.get('/', auth, async (req, res) => {
  if (!req.user.isAdmin) return res.status(403).json({ message: 'Forbidden' });
  const urls = await Url.find().populate('createdBy', 'username');
  res.json(urls);
});

// Get analytics for a specific URL
router.get('/:shortId', auth, async (req, res) => {
  const url = await Url.findOne({ shortId: req.params.shortId });
  if (!url) return res.status(404).json({ message: 'URL not found' });
  res.json(url);
});

export default router;
