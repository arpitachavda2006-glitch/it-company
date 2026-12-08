import { DatabaseSync } from 'node:sqlite';
import mysql from 'mysql2/promise';
import bcrypt from 'bcryptjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SEED_PORTFOLIO, SEED_SERVICES, SEED_TESTIMONIALS } from './seedData.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SQLITE_PATH = path.join(__dirname, 'data', 'tenacious.db');

let mode = 'sqlite';
let sqliteDb = null;
let mysqlPool = null;

export function getDbEngineLabel() {
  return mode === 'mysql' ? 'MySQL (mysql2)' : 'SQLite (Local Persistent Fallback — MySQL Ready)';
}

export async function initDatabase() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@tenacioustechies.local';
  const adminPassword = process.env.ADMIN_PASSWORD || 'Tenacious@2026';
  const adminHash = bcrypt.hashSync(adminPassword, 10);

  if (process.env.DB_CLIENT === 'mysql') {
    try {
      mysqlPool = mysql.createPool({
        host: process.env.MYSQL_HOST || '127.0.0.1',
        port: Number(process.env.MYSQL_PORT || 3306),
        user: process.env.MYSQL_USER || 'root',
        password: process.env.MYSQL_PASSWORD || '',
        database: process.env.MYSQL_DATABASE || 'tenacious_techies',
        waitForConnections: true,
        connectionLimit: 10,
      });
      await mysqlPool.query('SELECT 1');
      mode = 'mysql';
      await createTablesMysql();
      await seedDefaults(adminEmail, adminHash);
      console.log('[DB] Connected to MySQL');
      return;
    } catch (err) {
      console.warn('[DB] MySQL unavailable, falling back to local SQLite:', err.message);
      mysqlPool = null;
    }
  }

  mode = 'sqlite';
  sqliteDb = new DatabaseSync(SQLITE_PATH);
  createTablesSqlite();
  await seedDefaults(adminEmail, adminHash);
  console.log(`[DB] Connected to persistent SQLite at ${SQLITE_PATH}`);
}

function createTablesSqlite() {
  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT NOT NULL,
      title TEXT NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      features_json TEXT NOT NULL,
      icon_key TEXT NOT NULL DEFAULT 'website',
      accent TEXT NOT NULL DEFAULT 'blue',
      sort_order INTEGER NOT NULL DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS portfolio_projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      demo_label TEXT NOT NULL DEFAULT 'Demo Project',
      summary TEXT NOT NULL,
      architecture_notes TEXT NOT NULL,
      tech_stack_json TEXT NOT NULL,
      image_url TEXT NOT NULL DEFAULT '',
      preview_type TEXT NOT NULL DEFAULT 'webapp-ui',
      sort_order INTEGER NOT NULL DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS contact_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      company_name TEXT DEFAULT '',
      service_required TEXT NOT NULL,
      project_details TEXT DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS career_inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT DEFAULT '',
      track TEXT NOT NULL,
      experience_level TEXT NOT NULL,
      portfolio_url TEXT DEFAULT '',
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      client_name TEXT NOT NULL,
      company_name TEXT NOT NULL,
      feedback TEXT NOT NULL,
      rating INTEGER NOT NULL DEFAULT 5,
      is_placeholder INTEGER NOT NULL DEFAULT 1,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );
  `);
}

async function createTablesMysql() {
  const statements = [
    `CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role VARCHAR(50) NOT NULL DEFAULT 'admin',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS services (
      id INT AUTO_INCREMENT PRIMARY KEY,
      slug VARCHAR(120) NOT NULL,
      title VARCHAR(180) NOT NULL,
      short_description TEXT NOT NULL,
      full_description TEXT NOT NULL,
      features_json TEXT NOT NULL,
      icon_key VARCHAR(50) NOT NULL DEFAULT 'website',
      accent VARCHAR(30) NOT NULL DEFAULT 'blue',
      sort_order INT NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS portfolio_projects (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(200) NOT NULL,
      category VARCHAR(120) NOT NULL,
      demo_label VARCHAR(120) NOT NULL DEFAULT 'Demo Project',
      summary TEXT NOT NULL,
      architecture_notes TEXT NOT NULL,
      tech_stack_json TEXT NOT NULL,
      image_url VARCHAR(500) NOT NULL DEFAULT '',
      preview_type VARCHAR(50) NOT NULL DEFAULT 'webapp-ui',
      sort_order INT NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS contact_inquiries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(180) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(60) DEFAULT '',
      company_name VARCHAR(180) DEFAULT '',
      service_required VARCHAR(180) NOT NULL,
      project_details VARCHAR(255) DEFAULT '',
      message TEXT NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'New',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS career_inquiries (
      id INT AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(180) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(60) DEFAULT '',
      track VARCHAR(150) NOT NULL,
      experience_level VARCHAR(120) NOT NULL,
      portfolio_url VARCHAR(500) DEFAULT '',
      message TEXT NOT NULL,
      status VARCHAR(50) NOT NULL DEFAULT 'New',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
    `CREATE TABLE IF NOT EXISTS testimonials (
      id INT AUTO_INCREMENT PRIMARY KEY,
      client_name VARCHAR(180) NOT NULL,
      company_name VARCHAR(180) NOT NULL,
      feedback TEXT NOT NULL,
      rating INT NOT NULL DEFAULT 5,
      is_placeholder TINYINT(1) NOT NULL DEFAULT 1,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`,
  ];

  for (const sql of statements) {
    await mysqlPool.query(sql);
  }
}

export async function queryAll(sql, params = []) {
  if (mode === 'mysql') {
    const [rows] = await mysqlPool.query(sql, params);
    return rows;
  }
  return sqliteDb.prepare(sql).all(...params);
}

export async function queryOne(sql, params = []) {
  if (mode === 'mysql') {
    const [rows] = await mysqlPool.query(sql, params);
    return rows[0] || null;
  }
  return sqliteDb.prepare(sql).get(...params) || null;
}

export async function executeSql(sql, params = []) {
  if (mode === 'mysql') {
    const [res] = await mysqlPool.query(sql, params);
    return { insertId: res.insertId, affectedRows: res.affectedRows };
  }
  const info = sqliteDb.prepare(sql).run(...params);
  return { insertId: Number(info.lastInsertRowid), affectedRows: info.changes };
}

async function seedDefaults(adminEmail, adminHash) {
  const existingUser = await queryOne('SELECT id FROM users WHERE email = ?', [adminEmail]);
  if (!existingUser) {
    await executeSql('INSERT INTO users (email, password_hash, role) VALUES (?, ?, ?)', [
      adminEmail,
      adminHash,
      'admin',
    ]);
  }

  const serviceCount = await queryOne('SELECT COUNT(*) as cnt FROM services');
  if (!serviceCount || Number(serviceCount.cnt) === 0) {
    for (const s of SEED_SERVICES) {
      await executeSql(
        'INSERT INTO services (slug, title, short_description, full_description, features_json, icon_key, accent, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
        [
          s.slug,
          s.title,
          s.short_description,
          s.full_description,
          JSON.stringify(s.features),
          s.icon_key,
          s.accent,
          s.sort_order,
        ]
      );
    }
  }

  const portCount = await queryOne('SELECT COUNT(*) as cnt FROM portfolio_projects');
  if (!portCount || Number(portCount.cnt) === 0) {
    for (const p of SEED_PORTFOLIO) {
      await executeSql(
        'INSERT INTO portfolio_projects (title, category, demo_label, summary, architecture_notes, tech_stack_json, image_url, preview_type, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [
          p.title,
          p.category,
          p.demo_label,
          p.summary,
          p.architecture_notes,
          JSON.stringify(p.tech_stack),
          p.image_url,
          p.preview_type,
          p.sort_order,
        ]
      );
    }
  }

  const testCount = await queryOne('SELECT COUNT(*) as cnt FROM testimonials');
  if (!testCount || Number(testCount.cnt) === 0) {
    for (const t of SEED_TESTIMONIALS) {
      await executeSql(
        'INSERT INTO testimonials (client_name, company_name, feedback, rating, is_placeholder) VALUES (?, ?, ?, ?, ?)',
        [t.client_name, t.company_name, t.feedback, t.rating, t.is_placeholder ? 1 : 0]
      );
    }
  }
}
