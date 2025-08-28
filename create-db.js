import Database from 'better-sqlite3';
import dotenv from 'dotenv';

dotenv.config();

const dbPath = process.env.DATABASE_URL.replace('file:', '');
const db = new Database(dbPath);

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    sid TEXT PRIMARY KEY,
    sess TEXT NOT NULL,
    expire INTEGER NOT NULL
  );

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT,
    name TEXT,
    profile_image_url TEXT,
    role TEXT NOT NULL DEFAULT 'creator',
    created_at INTEGER NOT NULL DEFAULT (unixepoch()),
    updated_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS brands (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    logo TEXT,
    color_palette TEXT,
    vision TEXT,
    mission TEXT,
    brand_values TEXT,
    brand_guidelines TEXT,
    brand_story TEXT,
    target_audience TEXT,
    primary_contact_name TEXT,
    primary_contact_email TEXT,
    primary_contact_phone TEXT,
    primary_contact_role TEXT,
    secondary_contact_name TEXT,
    secondary_contact_email TEXT,
    secondary_contact_phone TEXT,
    secondary_contact_role TEXT,
    website TEXT,
    business_address TEXT,
    office_phone TEXT,
    business_type TEXT,
    industry TEXT,
    instagram_handle TEXT,
    facebook_page TEXT,
    twitter_handle TEXT,
    tiktok_handle TEXT,
    linkedin_page TEXT,
    custom_fields TEXT,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS platforms (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    access_token TEXT,
    is_active INTEGER DEFAULT 1,
    brand_id INTEGER REFERENCES brands(id)
  );

  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT NOT NULL,
    media_urls TEXT,
    media_types TEXT,
    platforms TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft',
    scheduled_at TEXT,
    published_at INTEGER,
    created_by TEXT REFERENCES users(id) NOT NULL,
    brand_id INTEGER REFERENCES brands(id) NOT NULL,
    hashtags TEXT,
    notes TEXT,
    ai_generated INTEGER DEFAULT 0,
    created_at INTEGER NOT NULL DEFAULT (unixepoch()),
    updated_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER REFERENCES posts(id) NOT NULL,
    user_id TEXT REFERENCES users(id) NOT NULL,
    content TEXT NOT NULL,
    parent_id INTEGER,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS approvals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER REFERENCES posts(id) NOT NULL,
    approver_id TEXT REFERENCES users(id) NOT NULL,
    status TEXT NOT NULL,
    feedback TEXT,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS collaborations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    post_id INTEGER REFERENCES posts(id) NOT NULL,
    user_id TEXT REFERENCES users(id) NOT NULL,
    role TEXT NOT NULL,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,
    category TEXT NOT NULL,
    description TEXT,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE TABLE IF NOT EXISTS user_skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id TEXT REFERENCES users(id) NOT NULL,
    skill_id INTEGER REFERENCES skills(id) NOT NULL,
    level TEXT NOT NULL,
    years_experience INTEGER,
    created_at INTEGER NOT NULL DEFAULT (unixepoch())
  );

  CREATE INDEX IF NOT EXISTS IDX_session_expire ON sessions(expire);
`);

console.log('Database tables created successfully!');
db.close();
