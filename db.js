import pg from 'pg';

const { Pool } = pg;
const connectionString = process.env.NETLIFY_DATABASE_URL || process.env.DATABASE_URL;
if (!connectionString) console.warn('Set NETLIFY_DATABASE_URL or DATABASE_URL.');
const isLocal = connectionString?.includes('localhost') || connectionString?.includes('127.0.0.1');

export const pool = new Pool({
  connectionString,
  max: 3,
  idleTimeoutMillis: 10_000,
  connectionTimeoutMillis: 8_000,
  ssl: connectionString && !isLocal ? { rejectUnauthorized: false } : false,
});
