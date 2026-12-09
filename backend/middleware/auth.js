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

export function requireAuth(req, res, next) {
  const payload = extractOptionalUser(req);
  if (!payload) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  req.user = payload;
  return next();
}
