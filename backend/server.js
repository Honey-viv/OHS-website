import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import { connectDatabase, isDatabaseConnected } from './config/db.js';
import authRoutes from './routes/auth.js';
import inquiryRoutes from './routes/inquiries.js';

const app = express();
const PORT = Number(process.env.PORT) || 5001;

const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, true);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'ohs-website-backend',
    dbConnected: isDatabaseConnected(),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/inquiries', inquiryRoutes);

app.use((_req, res) => {
  res.status(404).json({ error: 'API endpoint not found.' });
});

app.use((err, _req, res, _next) => {
  console.error('[Server] Unhandled error:', err);
  res.status(500).json({ error: 'Internal server error.' });
});

async function startServer() {
  await connectDatabase();
  app.listen(PORT, () => {
    console.log(`[Server] OHS Backend listening on http://localhost:${PORT}`);
  });
}

startServer();
