import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { isDatabaseConnected } from '../config/db.js';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getClearAuthCookieOptions,
  requireAuth,
  signAuthToken,
} from '../middleware/auth.js';
import { Inquiry } from '../models/Inquiry.js';
import { User } from '../models/User.js';

const router = Router();
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function deriveDisplayName(email) {
  const localPart = email.trim().split('@')[0] ?? '';
  const cleaned = localPart.replace(/[._+-]+/g, ' ').trim();
  if (!cleaned) return 'Member';
  const firstToken = cleaned.split(/\s+/)[0] ?? cleaned;
  const formatted = firstToken.charAt(0).toUpperCase() + firstToken.slice(1).toLowerCase();
  return formatted.length > 14 ? formatted.slice(0, 14) : formatted;
}

function deriveInitial(email) {
  const match = email.trim().match(/[A-Za-z0-9]/);
  return match ? match[0].toUpperCase() : 'U';
}

function ensureDbReady(res) {
  if (!isDatabaseConnected()) {
    res.status(503).json({
      error: 'Database is not connected yet. Please check MONGO_URI in backend/.env.',
    });
    return false;
  }
  return true;
}

router.post('/signup', async (req, res) => {
  if (!ensureDbReady(res)) return;

  const username = typeof req.body?.username === 'string' ? req.body.username.trim() : '';
  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (username.length < 2 || username.length > 40) {
    return res.status(400).json({
      field: 'username',
      error: 'Please enter a username (2 to 40 characters).',
    });
  }
  if (!email || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ field: 'email', error: 'Please enter a valid email address.' });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({ field: 'password', error: 'Password must be at least 6 characters.' });
  }

  try {
    const existing = await User.findOne({ email }).lean();
    if (existing) {
      return res.status(409).json({
        field: 'email',
        error: 'An account with this email already exists. Please sign in instead.',
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      email,
      passwordHash,
      displayName: username,
      initial: deriveInitial(username),
      mode: 'signup',
      lastSignedInAt: new Date(),
    });

    const token = signAuthToken(user);
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
    return res.status(201).json({
      user: user.toAuthPayload('signup'),
    });
  } catch (error) {
    console.error('[Auth] Signup error:', error);
    return res.status(500).json({ error: 'Failed to create account. Please try again.' });
  }
});

router.post('/signin', async (req, res) => {
  if (!ensureDbReady(res)) return;

  const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !EMAIL_PATTERN.test(email)) {
    return res.status(400).json({ field: 'email', error: 'Please enter a valid email address.' });
  }
  if (password.length < 6) {
    return res
      .status(400)
      .json({ field: 'password', error: 'Password must be at least 6 characters.' });
  }

  try {
    const user = await User.findOne({ email }).select('+passwordHash');
    if (!user) {
      return res.status(401).json({
        field: 'password',
        error: 'Invalid email or password.',
      });
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash);
    if (!validPassword) {
      return res.status(401).json({
        field: 'password',
        error: 'Invalid email or password.',
      });
    }

    user.lastSignedInAt = new Date();
    user.mode = 'signin';
    await user.save();

    const token = signAuthToken(user);
    res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
    return res.json({
      user: user.toAuthPayload('signin'),
    });
  } catch (error) {
    console.error('[Auth] Signin error:', error);
    return res.status(500).json({ error: 'Failed to sign in. Please try again.' });
  }
});

router.get('/me', requireAuth, async (req, res) => {
  if (!ensureDbReady(res)) return;

  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }
    const inquiryCount = await Inquiry.countDocuments({ userId: user._id });
    return res.json({
      user: {
        ...user.toAuthPayload(),
        inquiryCount,
      },
    });
  } catch (error) {
    console.error('[Auth] Profile lookup error:', error);
    return res.status(500).json({ error: 'Failed to load profile.' });
  }
});

router.patch('/me', requireAuth, async (req, res) => {
  if (!ensureDbReady(res)) return;

  const hasUsername = typeof req.body?.username === 'string';
  const username = hasUsername ? req.body.username.trim() : undefined;
  const hasPhone = typeof req.body?.phone === 'string';
  const phone = hasPhone ? req.body.phone.trim() : undefined;
  const hasLocation = typeof req.body?.preferredLocation === 'string';
  const preferredLocation = hasLocation ? req.body.preferredLocation.trim() : undefined;

  if (hasUsername && (username.length < 2 || username.length > 40)) {
    return res.status(400).json({
      field: 'username',
      error: 'Please enter a username (2 to 40 characters).',
    });
  }

  if (hasPhone && phone.length > 0 && !/^[+\d\s()-]{7,20}$/.test(phone)) {
    return res.status(400).json({
      field: 'phone',
      error: 'Please enter a valid phone or WhatsApp number.',
    });
  }

  if (
    hasLocation &&
    preferredLocation !== '' &&
    preferredLocation !== 'gurugram' &&
    preferredLocation !== 'himachal'
  ) {
    return res.status(400).json({
      field: 'preferredLocation',
      error: 'Invalid preferred office location.',
    });
  }

  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    if (hasUsername && username) {
      user.username = username;
      user.displayName = username;
      user.initial = deriveInitial(username);
    }
    if (hasPhone) {
      user.phone = phone;
    }
    if (hasLocation) {
      user.preferredLocation = preferredLocation;
    }

    await user.save();
    const inquiryCount = await Inquiry.countDocuments({ userId: user._id });

    return res.json({
      user: {
        ...user.toAuthPayload(),
        inquiryCount,
      },
    });
  } catch (error) {
    console.error('[Auth] Profile update error:', error);
    return res.status(500).json({ error: 'Failed to update profile.' });
  }
});

router.patch('/password', requireAuth, async (req, res) => {
  if (!ensureDbReady(res)) return;

  const currentPassword =
    typeof req.body?.currentPassword === 'string' ? req.body.currentPassword : '';
  const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

  if (currentPassword.length < 6) {
    return res.status(400).json({
      field: 'currentPassword',
      error: 'Please enter your current password.',
    });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({
      field: 'newPassword',
      error: 'New password must be at least 6 characters.',
    });
  }

  try {
    const user = await User.findById(req.user.userId).select('+passwordHash');
    if (!user) {
      return res.status(404).json({ error: 'User not found.' });
    }

    const matches = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!matches) {
      return res.status(401).json({
        field: 'currentPassword',
        error: 'Current password is incorrect.',
      });
    }

    user.passwordHash = await bcrypt.hash(newPassword, 10);
    await user.save();

    return res.json({ ok: true });
  } catch (error) {
    console.error('[Auth] Password update error:', error);
    return res.status(500).json({ error: 'Failed to update password.' });
  }
});

router.post('/signout', (_req, res) => {
  res.clearCookie(AUTH_COOKIE_NAME, getClearAuthCookieOptions());
  return res.json({ ok: true });
});

export default router;
