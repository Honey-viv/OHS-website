import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { isDatabaseConnected } from '../config/db.js';
import { requireAdmin, requireAuth } from '../middleware/auth.js';
import { Inquiry } from '../models/Inquiry.js';
import { Review } from '../models/Review.js';
import { User } from '../models/User.js';

const router = Router();

const reviewSubmitLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many review submissions. Please try again later.' },
});

function ensureDbReady(res) {
  if (!isDatabaseConnected()) {
    res.status(503).json({
      error: 'Database is not connected yet. Please check MONGO_URI in backend/.env.',
    });
    return false;
  }
  return true;
}

router.get('/', async (_req, res) => {
  if (!ensureDbReady(res)) return;

  try {
    const reviews = await Review.find({ status: 'approved' })
      .select('name role serviceTag rating quote createdAt')
      .sort({ createdAt: -1 })
      .limit(30)
      .lean();

    return res.json({
      reviews: reviews.map((item) => ({
        id: String(item._id),
        name: item.name,
        role: item.role,
        serviceTag: item.serviceTag,
        rating: item.rating,
        quote: item.quote,
        createdAt: item.createdAt,
      })),
    });
  } catch (error) {
    console.error('[Reviews] Public list error:', error);
    return res.status(500).json({ error: 'Failed to load reviews.' });
  }
});

router.get('/mine', requireAuth, async (req, res) => {
  if (!ensureDbReady(res)) return;

  try {
    const reviews = await Review.find({ userId: req.user.userId })
      .select('name role serviceTag rating quote status createdAt')
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    return res.json({
      reviews: reviews.map((item) => ({
        id: String(item._id),
        name: item.name,
        role: item.role,
        serviceTag: item.serviceTag,
        rating: item.rating,
        quote: item.quote,
        status: item.status,
        createdAt: item.createdAt,
      })),
    });
  } catch (error) {
    console.error('[Reviews] User list error:', error);
    return res.status(500).json({ error: 'Failed to load your reviews.' });
  }
});

router.post('/', requireAuth, reviewSubmitLimiter, async (req, res) => {
  if (!ensureDbReady(res)) return;

  const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
  const role = typeof req.body?.role === 'string' ? req.body.role.trim() : '';
  const serviceTag =
    typeof req.body?.serviceTag === 'string' ? req.body.serviceTag.trim() : '';
  const quote = typeof req.body?.quote === 'string' ? req.body.quote.trim() : '';
  const rating = Number(req.body?.rating);

  if (name.length < 2 || name.length > 80) {
    return res.status(400).json({ field: 'name', error: 'Please enter your name (2 to 80 characters).' });
  }
  if (!serviceTag || serviceTag.length > 100) {
    return res.status(400).json({ field: 'serviceTag', error: 'Please select a service.' });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return res.status(400).json({ field: 'rating', error: 'Please choose a rating between 1 and 5.' });
  }
  if (quote.length < 10 || quote.length > 600) {
    return res.status(400).json({
      field: 'quote',
      error: 'Please write a short review (10 to 600 characters).',
    });
  }

  try {
    const existingCount = await Review.countDocuments({
      userId: req.user.userId,
      status: { $in: ['pending', 'approved'] },
    });

    if (existingCount >= 2) {
      return res.status(409).json({
        error: 'You have reached the maximum number of submitted reviews for this account.',
      });
    }

    const account = await User.findById(req.user.userId).select('email').lean();
    const userEmail = account?.email || (typeof req.user.email === 'string' ? req.user.email.toLowerCase() : '');

    const inquiryCount = await Inquiry.countDocuments({
      $or: [
        { userId: req.user.userId },
        ...(userEmail ? [{ userEmail }] : []),
      ],
    });

    const review = await Review.create({
      userId: req.user.userId,
      userEmail,
      name,
      role: role || 'Verified Client',
      serviceTag,
      rating,
      quote,
      hasInquiry: inquiryCount > 0,
      status: 'pending',
    });

    return res.status(201).json({
      review: {
        id: String(review._id),
        name: review.name,
        role: review.role,
        serviceTag: review.serviceTag,
        rating: review.rating,
        quote: review.quote,
        status: review.status,
        createdAt: review.createdAt,
      },
    });
  } catch (error) {
    console.error('[Reviews] Create error:', error);
    return res.status(500).json({ error: 'Failed to submit review.' });
  }
});

router.get('/admin', requireAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  const statusFilter =
    typeof req.query?.status === 'string' ? req.query.status.trim() : '';
  const query = {};
  if (statusFilter === 'pending' || statusFilter === 'approved' || statusFilter === 'rejected') {
    query.status = statusFilter;
  }

  try {
    const reviews = await Review.find(query).sort({ createdAt: -1 }).limit(100).lean();
    return res.json({ reviews });
  } catch (error) {
    console.error('[Reviews] Admin list error:', error);
    return res.status(500).json({ error: 'Failed to load reviews.' });
  }
});

router.patch('/admin/:id', requireAdmin, async (req, res) => {
  if (!ensureDbReady(res)) return;

  const status = typeof req.body?.status === 'string' ? req.body.status.trim() : '';
  if (status !== 'pending' && status !== 'approved' && status !== 'rejected') {
    return res.status(400).json({ error: 'Status must be pending, approved, or rejected.' });
  }

  try {
    const updated = await Review.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).lean();

    if (!updated) {
      return res.status(404).json({ error: 'Review not found.' });
    }

    return res.json({ review: updated });
  } catch (error) {
    console.error('[Reviews] Admin update error:', error);
    return res.status(500).json({ error: 'Failed to update review status.' });
  }
});

export default router;
