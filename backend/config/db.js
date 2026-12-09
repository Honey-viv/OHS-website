import mongoose from 'mongoose';

/**
 * Connects to MongoDB using MONGO_URI from environment variables.
 * Returns true if connected, false if skipped/failed so the server can still
 * report health status clearly.
 */
export async function connectDatabase() {
  const uri = process.env.MONGO_URI?.trim();

  if (!uri) {
    console.warn('[DB] MONGO_URI is not set in backend/.env. Database features are disabled.');
    return false;
  }

  if (uri.includes('<db_username>') || uri.includes('<db_password>')) {
    console.warn(
      '[DB] MONGO_URI still contains placeholder (<db_username> or <db_password>). ' +
        'Update backend/.env with your actual MongoDB Atlas credentials.'
    );
    return false;
  }

  const dbName = process.env.MONGO_DB_NAME?.trim() || 'ohs_website';

  try {
    await mongoose.connect(uri, {
      dbName,
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`[DB] Connected to MongoDB (database: ${dbName})`);
    return true;
  } catch (error) {
    console.error('[DB] MongoDB connection failed:', error instanceof Error ? error.message : error);
    return false;
  }
}

export function isDatabaseConnected() {
  return mongoose.connection.readyState === 1;
}
