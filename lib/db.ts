import { Pool } from 'pg';

// Lazily-created shared connection pool.
// Reused across hot-reloads in dev so we don't exhaust connections,
// and NOT created at import time so `next build` works without DATABASE_URL.
declare global {
  // eslint-disable-next-line no-var
  var _pgPool: Pool | undefined;
}

function getPool(): Pool {
  if (global._pgPool) return global._pgPool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL is not set. Copy .env.local.example to .env.local.');
  }
  // Azure Database for PostgreSQL requires SSL.
  const useSsl = /azure\.com|sslmode=require/.test(connectionString);
  const pool = new Pool({
    connectionString,
    ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    max: 5,
  });
  global._pgPool = pool;
  return pool;
}

export async function query<T = any>(text: string, params?: any[]) {
  const res = await getPool().query(text, params);
  return res.rows as T[];
}
