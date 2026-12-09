import jwt from 'jsonwebtoken';

export const AUTH_COOKIE_NAME = 'ohs_token';

export function getJwtSecret() {
  return process.env.JWT_SECRET?.trim() || 'ohs-dev-jwt-secret-change-in-production';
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
