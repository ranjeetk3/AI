import 'dotenv/config';
import { createApp } from './app.js';
import { getDb } from './database.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = process.env.DATABASE_PATH || path.join(__dirname, '..', 'data', 'tickets.db');

if (!fs.existsSync(dbPath)) {
  console.warn('Database not found. Run: npm run db:migrate && npm run db:seed');
} else {
  getDb(dbPath);
}

const port = process.env.PORT || 3000;
const app = createApp();

app.listen(port, () => {
  console.log(`Support ticket API listening on http://localhost:${port}`);
});
