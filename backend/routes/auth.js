import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { isDatabaseConnected } from '../config/db.js';
import {
  AUTH_COOKIE_NAME,
  getAuthCookieOptions,
  getClearAuthCookieOptions,
  requireAuth,
  resolveEffectiveAccess,
  signAuthToken,
} from '../middleware/auth.js';
import { Inquiry } from '../models/Inquiry.js';
import { User } from '../models/User.js';
import { sendPasswordResetOtp } from '../services/notificationService.js';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const OTP_PATTERN = /^\d{6}$/;
const RESET_OTP_TTL_MS = 10 * 60 * 1000;
const MAX_OTP_ATTEMPTS = 5;

function deriveInitial(email) {
  const match = email.trim().match(/[A-Za-z0-9]/);
  return match ? match[0].toUpperCase() : 'U';
}

function hashOtp(otp) {
  return crypto.createHash('sha256').update(otp).digest('hex');
}

function safeCompareHash(a, b) {
  if (!a || !b || a.length !== b.length) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(a, 'utf8'), Buffer.from(b, 'utf8'));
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

export function createAuthRouter({ sendResetOtp = sendPasswordResetOtp } = {}) {
  const router = Router();

  const forgotLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 8,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many password reset requests. Please try again later.' },
  });

  const resetLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 12,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many verification attempts. Please try again later.' },
  });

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
        user: user.toAuthPayload('signup', resolveEffectiveAccess(user)),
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

      if (user.isActive === false) {
        return res.status(403).json({
          field: 'email',
          error: 'This account has been deactivated. Please contact an administrator.',
        });
      }

      user.lastSignedInAt = new Date();
      user.mode = 'signin';
      await user.save();

      const token = signAuthToken(user);
      res.cookie(AUTH_COOKIE_NAME, token, getAuthCookieOptions());
      return res.json({
        user: user.toAuthPayload('signin', resolveEffectiveAccess(user)),
      });
    } catch (error) {
      console.error('[Auth] Signin error:', error);
      return res.status(500).json({ error: 'Failed to sign in. Please try again.' });
    }
  });

  router.post('/forgot-password', forgotLimiter, async (req, res) => {
    if (!ensureDbReady(res)) return;

    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    if (!email || !EMAIL_PATTERN.test(email)) {
      return res.status(400).json({ field: 'email', error: 'Please enter a valid email address.' });
    }

    const genericResponse = {
      ok: true,
      message: 'If an account exists for this email, a 6-digit reset code has been sent.',
    };

    try {
      const user = await User.findOne({ email }).select(
        '+resetOtpHash +resetOtpExpiresAt +resetOtpAttempts'
      );

      if (!user || user.isActive === false) {
        return res.json(genericResponse);
      }

      const otp = String(crypto.randomInt(100000, 1000000));
      user.resetOtpHash = hashOtp(otp);
      user.resetOtpExpiresAt = new Date(Date.now() + RESET_OTP_TTL_MS);
      user.resetOtpAttempts = 0;
      await user.save();

      const mailResult = await sendResetOtp({
        email: user.email,
        displayName: user.displayName,
        otp,
        expiresInMinutes: 10,
      });

      if (!mailResult?.sent) {
        user.resetOtpHash = '';
        user.resetOtpExpiresAt = null;
        user.resetOtpAttempts = 0;
        await user.save();
        return res.status(503).json({
          error: 'Unable to send verification email right now. Please try again shortly.',
        });
      }

      return res.json(genericResponse);
    } catch (error) {
      console.error('[Auth] Forgot password error:', error);
      return res.status(500).json({ error: 'Failed to process password reset request.' });
    }
  });

  router.post('/reset-password', resetLimiter, async (req, res) => {
    if (!ensureDbReady(res)) return;

    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const otp = typeof req.body?.otp === 'string' ? req.body.otp.trim() : '';
    const newPassword = typeof req.body?.newPassword === 'string' ? req.body.newPassword : '';

    if (!email || !EMAIL_PATTERN.test(email)) {
      return res.status(400).json({ field: 'email', error: 'Please enter a valid email address.' });
    }
    if (!OTP_PATTERN.test(otp)) {
      return res.status(400).json({
        field: 'otp',
        error: 'Please enter the 6-digit verification code.',
      });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({
        field: 'newPassword',
        error: 'New password must be at least 6 characters.',
      });
    }

    try {
      const user = await User.findOne({ email }).select(
        '+passwordHash +resetOtpHash +resetOtpExpiresAt +resetOtpAttempts'
      );

      if (!user || !user.resetOtpHash || !user.resetOtpExpiresAt) {
        return res.status(400).json({
          field: 'otp',
          error: 'Invalid or expired reset code. Please request a new code.',
        });
      }

      if (user.isActive === false) {
        return res.status(403).json({
          error: 'This account has been deactivated. Please contact an administrator.',
        });
      }

      if (user.resetOtpExpiresAt.getTime() < Date.now()) {
        user.resetOtpHash = '';
        user.resetOtpExpiresAt = null;
        user.resetOtpAttempts = 0;
        await user.save();
        return res.status(400).json({
          field: 'otp',
          error: 'Verification code has expired. Please request a new code.',
        });
      }

      if ((user.resetOtpAttempts || 0) >= MAX_OTP_ATTEMPTS) {
        user.resetOtpHash = '';
        user.resetOtpExpiresAt = null;
        user.resetOtpAttempts = 0;
        await user.save();
        return res.status(429).json({
          field: 'otp',
          error: 'Too many invalid attempts. Please request a new reset code.',
        });
      }

      const incomingHash = hashOtp(otp);
      if (!safeCompareHash(incomingHash, user.resetOtpHash)) {
        const nextAttempts = (user.resetOtpAttempts || 0) + 1;
        if (nextAttempts >= MAX_OTP_ATTEMPTS) {
          user.resetOtpHash = '';
          user.resetOtpExpiresAt = null;
          user.resetOtpAttempts = 0;
          await user.save();
          return res.status(429).json({
            field: 'otp',
            error: 'Too many invalid attempts. Please request a new reset code.',
          });
        }
        user.resetOtpAttempts = nextAttempts;
        await user.save();
        return res.status(400).json({
          field: 'otp',
          error: 'Incorrect verification code.',
        });
      }

      user.passwordHash = await bcrypt.hash(newPassword, 10);
      user.resetOtpHash = '';
      user.resetOtpExpiresAt = null;
      user.resetOtpAttempts = 0;
      await user.save();

      return res.json({
        ok: true,
        message: 'Password reset successfully. You can now sign in.',
      });
    } catch (error) {
      console.error('[Auth] Reset password error:', error);
      return res.status(500).json({ error: 'Failed to reset password.' });
    }
  });

  router.get('/me', requireAuth, async (req, res) => {
    if (!ensureDbReady(res)) return;

    try {
      const user = await User.findById(req.user.userId);
      if (!user) {
        return res.status(404).json({ error: 'User not found.' });
      }
      if (user.isActive === false) {
        return res.status(403).json({ error: 'This account has been deactivated.' });
      }
      const inquiryCount = await Inquiry.countDocuments({ userId: user._id });
      return res.json({
        user: {
          ...user.toAuthPayload(undefined, resolveEffectiveAccess(user)),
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
          ...user.toAuthPayload(undefined, resolveEffectiveAccess(user)),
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

  return router;
}

export default createAuthRouter();
