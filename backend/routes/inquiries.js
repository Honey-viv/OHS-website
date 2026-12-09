import { Router } from 'express';
import { isDatabaseConnected } from '../config/db.js';
import { extractOptionalUser, requireAuth } from '../middleware/auth.js';
import { Inquiry } from '../models/Inquiry.js';

const router = Router();

router.post('/', async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      error: 'Database is not connected yet. Please check MONGO_URI in backend/.env.',
    });
  }

  const fullName = typeof req.body?.fullName === 'string' ? req.body.fullName.trim() : '';
  const service = typeof req.body?.service === 'string' ? req.body.service.trim() : '';
  const serviceId = typeof req.body?.serviceId === 'string' ? req.body.serviceId.trim() : '';
  const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';
  const deskId = typeof req.body?.deskId === 'string' ? req.body.deskId.trim() : 'primary';
  const deskDisplay =
    typeof req.body?.deskDisplay === 'string' ? req.body.deskDisplay.trim() : '';
  const language = typeof req.body?.language === 'string' ? req.body.language.trim() : 'en';

  if (fullName.length < 2) {
    return res.status(400).json({ error: 'Please enter your name (at least 2 characters).' });
  }
  if (!service) {
    return res.status(400).json({ error: 'Please select a service.' });
  }
  if (message.length < 5) {
    return res.status(400).json({ error: 'Please enter a brief message (at least 5 characters).' });
  }

  try {
    const authUser = extractOptionalUser(req);
    const inquiry = await Inquiry.create({
      fullName,
      service,
      serviceId,
      message,
      deskId,
      deskDisplay,
      language,
      userId: authUser?.userId || null,
    });

    return res.status(201).json({
      inquiry: {
        id: String(inquiry._id),
        fullName: inquiry.fullName,
        service: inquiry.service,
        serviceId: inquiry.serviceId,
        deskId: inquiry.deskId,
        status: inquiry.status,
        createdAt: inquiry.createdAt,
      },
    });
  } catch (error) {
    console.error('[Inquiries] Create error:', error);
    return res.status(500).json({ error: 'Failed to save inquiry.' });
  }
});

router.get('/', requireAuth, async (req, res) => {
  if (!isDatabaseConnected()) {
    return res.status(503).json({
      error: 'Database is not connected yet. Please check MONGO_URI in backend/.env.',
    });
  }

  try {
    const inquiries = await Inquiry.find({ userId: req.user.userId })
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    return res.json({ inquiries });
  } catch (error) {
    console.error('[Inquiries] List error:', error);
    return res.status(500).json({ error: 'Failed to load inquiries.' });
  }
});

export default router;
