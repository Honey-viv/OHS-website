import jwt from 'jsonwebtoken';

export function getJwtSecret() {
  return process.env.JWT_SECRET?.trim() || 'ohs-dev-jwt-secret-change-in-production';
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

/**
 * Extracts and verifies a Bearer JWT if present. Returns null if missing/invalid.
 */
export function extractOptionalUser(req) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  const token = header.slice('Bearer '.length).trim();
  if (!token) {
    return null;
  }
  try {
    return jwt.verify(token, getJwtSecret());
  } catch {
    return null;
  }
}

/**
 * Express middleware requiring a valid Bearer JWT.
 */
export function requireAuth(req, res, next) {
  const payload = extractOptionalUser(req);
  if (!payload) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  req.user = payload;
  return next();
}
