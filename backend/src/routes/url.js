import express from 'express';
import { nanoid } from 'nanoid';
import Url from '../models/Url.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Create short URL
router.post('/', auth, async (req, res) => {
  const { originalUrl } = req.body;
  if (!originalUrl) return res.status(400).json({ message: 'Original URL required' });
  const shortId = nanoid(7);
  const url = new Url({ originalUrl, shortId, createdBy: req.user.id });
  await url.save();
  res.json({ shortId, originalUrl });
});

// Redirect to original URL and track analytics
router.get('/:shortId', async (req, res) => {
  const url = await Url.findOne({ shortId: req.params.shortId });
  if (!url) return res.status(404).json({ message: 'URL not found' });
  url.clicks++;
  url.analytics.push({
    timestamp: new Date(),
    referrer: req.get('Referrer') || '',
    ip: req.ip
  });
  await url.save();
  res.redirect(url.originalUrl);
});

export default router;
