import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { config } from './config.js';

let db = null;

export async function initDb() {
  db = await open({
    filename: config.dbPath,
    driver: sqlite3.Database
  });

  // Create users table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      telegram_id INTEGER PRIMARY KEY,
      username TEXT,
      language TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create movies table
  await db.exec(`
    CREATE TABLE IF NOT EXISTS movies (
      code TEXT PRIMARY KEY,
      file_id TEXT,
      file_type TEXT,
      caption TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Create channels table (mandatory subscription channels)
  await db.exec(`
    CREATE TABLE IF NOT EXISTS channels (
      username TEXT PRIMARY KEY,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  
  console.log('Database initialized successfully at:', config.dbPath);
  return db;
}

// User functions
export async function getUser(telegramId) {
  return await db.get('SELECT * FROM users WHERE telegram_id = ?', [telegramId]);
}

export async function saveUser(telegramId, username, language) {
  return await db.run(
    'INSERT OR REPLACE INTO users (telegram_id, username, language) VALUES (?, ?, ?)',
    [telegramId, username, language]
  );
}

export async function updateUserLanguage(telegramId, language) {
  return await db.run(
    'UPDATE users SET language = ? WHERE telegram_id = ?',
    [language, telegramId]
  );
}

export async function getAllUsers() {
  return await db.all('SELECT telegram_id FROM users');
}

export async function getUsersCount() {
  const result = await db.get('SELECT COUNT(*) as count FROM users');
  return result ? result.count : 0;
}

// Movie functions
export async function getMovie(code) {
  // Normalize code (case-insensitive, trimmed)
  const normalized = code.toString().trim().toLowerCase();
  return await db.get('SELECT * FROM movies WHERE LOWER(code) = ?', [normalized]);
}

export async function searchMovies(query) {
  const term = `%${query.trim()}%`;
  return await db.all('SELECT * FROM movies WHERE caption LIKE ?', [term]);
}

export async function addMovie(code, fileId, fileType, caption) {
  const normalized = code.toString().trim().toLowerCase();
  return await db.run(
    'INSERT OR REPLACE INTO movies (code, file_id, file_type, caption) VALUES (?, ?, ?, ?)',
    [normalized, fileId, fileType, caption]
  );
}

export async function deleteMovie(code) {
  const normalized = code.toString().trim().toLowerCase();
  return await db.run('DELETE FROM movies WHERE LOWER(code) = ?', [normalized]);
}

export async function getMoviesCount() {
  const result = await db.get('SELECT COUNT(*) as count FROM movies');
  return result ? result.count : 0;
}

// Channels functions
export async function getChannels() {
  return await db.all('SELECT username FROM channels');
}

export async function addChannel(username) {
  const cleanUsername = username.replace('@', '').trim();
  return await db.run('INSERT OR IGNORE INTO channels (username) VALUES (?)', [cleanUsername]);
}

export async function removeChannel(username) {
  const cleanUsername = username.replace('@', '').trim();
  return await db.run('DELETE FROM channels WHERE username = ?', [cleanUsername]);
}
