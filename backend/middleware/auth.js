import jwt from 'jsonwebtoken';

export const AUTH_COOKIE_NAME = 'ohs_token';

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

export function requireAdmin(req, res, next) {
  const payload = extractOptionalUser(req);
  if (!payload) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  if (!isAdminEmail(payload.email)) {
    return res.status(403).json({ error: 'Admin access required.' });
  }
  req.user = payload;
  return next();
}
