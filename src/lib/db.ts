// lib/db.ts
import { Pool } from 'pg';

const pool = new Pool({
  host: process.env.PGHOST,
  port: parseInt(process.env.PGPORT || '5432'),
  database: process.env.PGDATABASE,
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  ssl: false, // since you're connecting locally without SSL
  connectionTimeoutMillis: 10000, // optional: 10 sec timeout
});

export default pool;
