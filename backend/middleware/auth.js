import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

export const AUTH_COOKIE_NAME = 'ohs_token';
export const STAFF_ROLES = new Set(['super_admin', 'branch_manager', 'employee']);

const DEV_FALLBACK_SECRET = 'ohs-dev-jwt-secret-change-in-production';
const PLACEHOLDER_SECRET = 'replace-with-a-strong-random-secret';

export function getJwtSecret() {
  const secret = process.env.JWT_SECRET?.trim();
  const isProd = process.env.NODE_ENV === 'production';

  if (!secret || secret === PLACEHOLDER_SECRET || secret.length < 32) {
    if (isProd) {
      throw new Error('JWT_SECRET must be set to a strong secret (at least 32 characters) in production.');
    }
    return secret && secret !== PLACEHOLDER_SECRET ? secret : DEV_FALLBACK_SECRET;
  }

  return secret;
}

export function getAuthCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    sameSite: process.env.COOKIE_SAME_SITE?.trim() || 'lax',
    secure: isProd,
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

export function getClearAuthCookieOptions() {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true,
    sameSite: process.env.COOKIE_SAME_SITE?.trim() || 'lax',
    secure: isProd,
    path: '/',
  };
}

export function signAuthToken(user) {
  return jwt.sign(
    {
      userId: String(user._id),
      email: user.email,
    },
    getJwtSecret(),
    { expiresIn: '7d' }
  );
}

function parseCookieHeader(cookieHeader) {
  const cookies = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') {
    return cookies;
  }
  for (const part of cookieHeader.split(';')) {
    const eqIndex = part.indexOf('=');
    if (eqIndex === -1) continue;
    const key = part.slice(0, eqIndex).trim();
    const val = part.slice(eqIndex + 1).trim();
    if (!key) continue;
    try {
      cookies[key] = decodeURIComponent(val);
    } catch {
      cookies[key] = val;
    }
  }
  return cookies;
}

export function extractOptionalUser(req) {
  let token = '';

  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    token = header.slice('Bearer '.length).trim();
  }

  if (!token) {
    const cookies = parseCookieHeader(req.headers.cookie);
    if (typeof cookies[AUTH_COOKIE_NAME] === 'string') {
      token = cookies[AUTH_COOKIE_NAME].trim();
    }
  }

  if (!token) {
    return null;
  }

  try {
    return jwt.verify(token, getJwtSecret());
  } catch {
    return null;
  }
}

export function requireAuth(req, res, next) {
  const payload = extractOptionalUser(req);
  if (!payload) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  req.user = payload;
  return next();
}

export function isAdminEmail(email) {
  if (!email || typeof email !== 'string') {
    return false;
  }
  const list = (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  return list.includes(email.trim().toLowerCase());
}

export function resolveEffectiveAccess(userDoc) {
  if (!userDoc) {
    return { role: 'customer', branch: '' };
  }
  if (isAdminEmail(userDoc.email) || userDoc.role === 'super_admin') {
    return { role: 'super_admin', branch: 'all' };
  }
  return {
    role: userDoc.role || 'customer',
    branch: userDoc.branch || '',
  };
}

export function requireStaffRoles(...allowedRoles) {
  const roleSet = new Set(allowedRoles.length ? allowedRoles : Array.from(STAFF_ROLES));
  return async function staffRoleMiddleware(req, res, next) {
    const payload = extractOptionalUser(req);
    if (!payload) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    try {
      const userDoc = await User.findById(payload.userId).lean();
      if (!userDoc) {
        return res.status(401).json({ error: 'Account not found.' });
      }
      if (userDoc.isActive === false) {
        return res.status(403).json({ error: 'Your account has been deactivated.' });
      }

      const access = resolveEffectiveAccess(userDoc);
      if (!roleSet.has(access.role)) {
        return res.status(403).json({ error: 'Insufficient permissions for this resource.' });
      }

      req.user = payload;
      req.staffUser = {
        id: String(userDoc._id),
        email: userDoc.email,
        username: userDoc.username || userDoc.displayName,
        displayName: userDoc.displayName,
        role: access.role,
        branch: access.branch,
      };
      return next();
    } catch (error) {
      return next(error);
    }
  };
}

export const requireStaff = requireStaffRoles('super_admin', 'branch_manager', 'employee');
export const requireAdmin = requireStaffRoles('super_admin', 'branch_manager');
export const requireSuperAdmin = requireStaffRoles('super_admin');

export function createCsrfOriginGuard(allowedOrigins) {
  const safeMethods = new Set(['GET', 'HEAD', 'OPTIONS']);
  return function verifyCsrfOrigin(req, res, next) {
    if (safeMethods.has(req.method)) {
      return next();
    }

    if (allowedOrigins.includes('*')) {
      return next();
    }

    const originHeader = req.headers.origin;
    const refererHeader = req.headers.referer;

    let requestOrigin = '';
    if (typeof originHeader === 'string' && originHeader.trim()) {
      requestOrigin = originHeader.trim();
    } else if (typeof refererHeader === 'string' && refererHeader.trim()) {
      try {
        requestOrigin = new URL(refererHeader).origin;
      } catch {
        return res.status(403).json({ error: 'Invalid request referer.' });
      }
    }

    if (requestOrigin && !allowedOrigins.includes(requestOrigin)) {
      return res.status(403).json({ error: 'Cross-origin state mutation blocked.' });
    }

    return next();
  };
}
