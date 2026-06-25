import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load .env file
dotenv.config({ path: path.join(__dirname, '.env') });

export const config = {
  botToken: process.env.BOT_TOKEN || '',
  adminId: parseInt(process.env.ADMIN_ID || '0', 10),
  dbPath: process.env.DB_PATH || path.join(__dirname, 'bot.db'),
};

if (!config.botToken || config.botToken === 'YOUR_BOT_TOKEN_HERE') {
  console.warn('Warning: BOT_TOKEN is not set in .env file!');
}

if (!config.adminId || isNaN(config.adminId)) {
  console.warn('Warning: ADMIN_ID is not set or invalid in .env file!');
}
