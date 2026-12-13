import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { rateLimit } from 'express-rate-limit';
import helmet from 'helmet';
import { connectDatabase, isDatabaseConnected } from './config/db.js';
import { createCsrfOriginGuard, getJwtSecret } from './middleware/auth.js';
import adminRoutes from './routes/admin.js';
import authRoutes from './routes/auth.js';
import inquiryRoutes from './routes/inquiries.js';
import reviewRoutes from './routes/reviews.js';

const app = express();
const PORT = Number(process.env.PORT) || 5001;

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many authentication attempts. Please try again later.' },
});

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many inquiry requests. Please try again shortly.' },
});

const reviewLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 120,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many requests. Please try again shortly.' },
});

const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { error: 'Too many admin requests. Please slow down.' },
});

app.set('trust proxy', 1);
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));
app.use('/api', createCsrfOriginGuard(allowedOrigins));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'ohs-website-backend',
    dbConnected: isDatabaseConnected(),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/inquiries', inquiryLimiter, inquiryRoutes);
app.use('/api/reviews', reviewLimiter, reviewRoutes);
app.use('/api/admin', adminLimiter, adminRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use((err, _req, res, _next) => {
  const status = typeof err?.status === 'number' ? err.status : 500;
  if (status >= 500) {
    console.error('[Server] Unhandled error:', err);
  }
  const isProd = process.env.NODE_ENV === 'production';
  const message =
    status >= 500 && isProd ? 'Internal server error.' : err?.message || 'Internal server error.';
  res.status(status).json({ error: message });
});

async function startServer() {
  getJwtSecret();
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`[Server] OHS Backend listening on http://localhost:${PORT}`);
  });
}

startServer();
