import Database from 'better-sqlite3';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

let db = null;

export function getDb(dbPath) {
  if (db) return db;

  const resolvedPath = dbPath || process.env.DATABASE_PATH || path.join(__dirname, '..', 'data', 'tickets.db');
  const dataDir = path.dirname(resolvedPath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  db = new Database(resolvedPath);
  db.pragma('foreign_keys = ON');
  return db;
}

export function initTestDb() {
  const testPath = path.join(__dirname, '..', 'data', 'test-tickets.db');
  const dataDir = path.dirname(testPath);
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }
  if (fs.existsSync(testPath)) {
    fs.unlinkSync(testPath);
  }
  process.env.DATABASE_PATH = testPath;
  db = new Database(testPath);
  db.pragma('foreign_keys = ON');
  const schema = fs.readFileSync(path.join(__dirname, '..', 'db', 'schema.sql'), 'utf8');
  db.exec(schema);
  const seed = fs.readFileSync(path.join(__dirname, '..', 'db', 'seed.sql'), 'utf8');
  db.exec(seed);
  return db;
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
  }
}

export function resetDbForTests() {
  closeDb();
}
