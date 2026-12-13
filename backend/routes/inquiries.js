import { Router } from 'express';
import { isDatabaseConnected } from '../config/db.js';
import { extractOptionalUser, requireAuth } from '../middleware/auth.js';
import { Inquiry } from '../models/Inquiry.js';
import { InquiryHistory } from '../models/InquiryHistory.js';
import { User } from '../models/User.js';
import { notifyNewInquiry } from '../services/notificationService.js';

const router = Router();

function resolveBranch(rawBranch, preferredLocation) {
  if (rawBranch === 'una' || rawBranch === 'gurugram') {
    return rawBranch;
  }
  if (preferredLocation === 'himachal' || preferredLocation === 'una') {
    return 'una';
  }
  return 'gurugram';
}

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
  const rawBranch = typeof req.body?.branch === 'string' ? req.body.branch.trim() : '';
  const bodyPhone = typeof req.body?.phone === 'string' ? req.body.phone.trim() : '';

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
    let userId = null;
    let userEmail = '';
    let userDisplayName = '';
    let userPhone = bodyPhone;
    let preferredLocation = '';

    if (authUser?.userId) {
      const account = await User.findById(authUser.userId)
        .select('email displayName phone preferredLocation')
        .lean();
      if (account) {
        userId = account._id;
        userEmail = account.email || '';
        userDisplayName = account.displayName || '';
        if (!userPhone && account.phone) {
          userPhone = account.phone;
        }
        preferredLocation = account.preferredLocation || '';
      } else if (typeof authUser.email === 'string') {
        userId = authUser.userId;
        userEmail = authUser.email.toLowerCase();
      }
    }

    const source = req.body?.source === 'service_link' ? 'service_link' : 'contact_form';
    const branch = resolveBranch(rawBranch, preferredLocation);

    const inquiry = await Inquiry.create({
      fullName,
      service,
      serviceId,
      message,
      deskId,
      deskDisplay,
      branch,
      language,
      userId,
      userEmail,
      userDisplayName,
      userPhone,
      source,
    });

    await InquiryHistory.create({
      inquiryId: inquiry._id,
      action: 'created',
      previousValue: '',
      newValue: 'new',
      actorId: userId,
      actorName: userDisplayName || fullName,
      actorEmail: userEmail,
      actorRole: 'customer',
    }).catch((err) => {
      console.error('[Inquiries] History creation failed:', err);
    });

    void notifyNewInquiry(inquiry).catch((err) => {
      console.error('[Inquiries] Background notification error:', err);
    });

    return res.status(201).json({
      inquiry: {
        id: String(inquiry._id),
        fullName: inquiry.fullName,
        service: inquiry.service,
        serviceId: inquiry.serviceId,
        deskId: inquiry.deskId,
        branch: inquiry.branch,
        userEmail: inquiry.userEmail,
        status: inquiry.status,
        priority: inquiry.priority,
        createdAt: inquiry.createdAt,
        updatedAt: inquiry.updatedAt,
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
    const rawInquiries = await Inquiry.find({
      $or: [
        { userId: req.user.userId },
        ...(typeof req.user.email === 'string' && req.user.email
          ? [{ userEmail: req.user.email.toLowerCase() }]
          : []),
      ],
    })
      .select(
        '_id fullName service serviceId message deskId deskDisplay branch language status priority assignedTo createdAt updatedAt contactedAt resolvedAt closedAt'
      )
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const inquiries = rawInquiries.map(({ assignedTo, ...rest }) => ({
      ...rest,
      isAssigned: Boolean(assignedTo),
    }));

    return res.json({ inquiries });
  } catch (error) {
    console.error('[Inquiries] List error:', error);
    return res.status(500).json({ error: 'Failed to load inquiries.' });
  }
});

export default router;
