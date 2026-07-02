import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import Database from 'better-sqlite3';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '..', 'data', 'tickets.db');

if (!fs.existsSync(dbPath)) {
  console.error('Database not found. Run npm run db:migrate first.');
  process.exit(1);
}

const seed = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf8');
const db = new Database(dbPath);
db.pragma('foreign_keys = ON');
db.exec(seed);
db.close();

console.log('Database seeded.');
