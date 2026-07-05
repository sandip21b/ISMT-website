// Runs db/init.sql against DATABASE_URL. Cross-platform (Windows local + Linux VM).
// Usage: npm run db:init
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import pg from 'pg';

// Load .env.local if present (no dependency on dotenv).
try {
  const env = readFileSync('.env.local', 'utf8');
  for (const line of env.split('\n')) {
    const m = line.match(/^\s*([\w.]+)\s*=\s*(.*)\s*$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
  }
} catch {}

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('DATABASE_URL is not set. Create .env.local first.');
  process.exit(1);
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const sql = readFileSync(join(__dirname, '..', 'db', 'init.sql'), 'utf8');
const useSsl = /azure\.com|sslmode=require/.test(connectionString);

const client = new pg.Client({ connectionString, ssl: useSsl ? { rejectUnauthorized: false } : undefined });
try {
  await client.connect();
  await client.query(sql);
  console.log('✅ Migration applied: contacts table is ready.');
} catch (err) {
  console.error('❌ Migration failed:', err.message);
  process.exit(1);
} finally {
  await client.end();
}
