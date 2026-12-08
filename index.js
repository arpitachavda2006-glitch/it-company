import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import {
  executeSql,
  getDbEngineLabel,
  initDatabase,
  queryAll,
  queryOne,
} from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 5000);
const JWT_SECRET = process.env.JWT_SECRET || 'tenacious_techies_dev_secret_change_me';

const app = express();
app.use(cors());
app.use(express.json());

function mapService(row) {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    short_description: row.short_description,
    full_description: row.full_description,
    features: JSON.parse(row.features_json || '[]'),
    icon_key: row.icon_key,
    accent: row.accent,
    sort_order: row.sort_order,
  };
}

function mapPortfolio(row) {
  return {
    id: row.id,
    title: row.title,
    category: row.category,
    demo_label: row.demo_label,
    summary: row.summary,
    architecture_notes: row.architecture_notes,
    tech_stack: JSON.parse(row.tech_stack_json || '[]'),
    image_url: row.image_url,
    preview_type: row.preview_type,
    sort_order: row.sort_order,
  };
}

function mapTestimonial(row) {
  return {
    id: row.id,
    client_name: row.client_name,
    company_name: row.company_name,
    feedback: row.feedback,
    rating: row.rating,
    is_placeholder: Boolean(row.is_placeholder),
  };
}

function requireAdmin(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) {
    return res.status(401).json({ error: 'Unauthorized: missing token' });
  }
  try {
    req.admin = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ error: 'Unauthorized: invalid or expired token' });
  }
}

// Health check
app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', dbEngine: getDbEngineLabel() });
});

// Public GET routes
app.get('/api/services', async (_req, res) => {
  try {
    const rows = await queryAll('SELECT * FROM services ORDER BY sort_order ASC, id ASC');
    res.json(rows.map(mapService));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/portfolio', async (_req, res) => {
  try {
    const rows = await queryAll('SELECT * FROM portfolio_projects ORDER BY sort_order ASC, id DESC');
    res.json(rows.map(mapPortfolio));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/testimonials', async (_req, res) => {
  try {
    const rows = await queryAll('SELECT * FROM testimonials ORDER BY id ASC');
    res.json(rows.map(mapTestimonial));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Public Inquiry Submission Routes
app.post('/api/contacts', async (req, res) => {
  try {
    const {
      full_name = '',
      email = '',
      phone = '',
      company_name = '',
      service_required = '',
      project_details = '',
      message = '',
    } = req.body || {};

    if (!full_name.trim() || !email.trim() || !service_required.trim() || !message.trim()) {
      return res.status(400).json({ error: 'Please complete all required inquiry fields.' });
    }

    const result = await executeSql(
      'INSERT INTO contact_inquiries (full_name, email, phone, company_name, service_required, project_details, message) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [full_name.trim(), email.trim(), phone.trim(), company_name.trim(), service_required.trim(), project_details.trim(), message.trim()]
    );

    res.status(201).json({ id: result.insertId, message: 'Contact inquiry saved.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/careers', async (req, res) => {
  try {
    const {
      full_name = '',
      email = '',
      phone = '',
      track = 'Web Development Careers',
      experience_level = 'Student / Fresher',
      portfolio_url = '',
      message = '',
    } = req.body || {};

    if (!full_name.trim() || !email.trim() || !message.trim()) {
      return res.status(400).json({ error: 'Please provide your name, email, and career goals.' });
    }

    const result = await executeSql(
      'INSERT INTO career_inquiries (full_name, email, phone, track, experience_level, portfolio_url, message) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [full_name.trim(), email.trim(), phone.trim(), track.trim(), experience_level.trim(), portfolio_url.trim(), message.trim()]
    );

    res.status(201).json({ id: result.insertId, message: 'Career enquiry saved.' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email = '', password = '' } = req.body || {};
    const user = await queryOne('SELECT * FROM users WHERE email = ?', [email.trim()]);
    if (!user || !bcrypt.compareSync(password, user.password_hash)) {
      return res.status(401).json({ error: 'Invalid admin email or password.' });
    }
    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
      expiresIn: '12h',
    });
    res.json({ token, admin: { email: user.email } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin Services CRUD
app.post('/api/admin/services', requireAdmin, async (req, res) => {
  try {
    const { slug, title, short_description, full_description, features = [], icon_key = 'website', accent = 'blue', sort_order = 1 } = req.body;
    const result = await executeSql(
      'INSERT INTO services (slug, title, short_description, full_description, features_json, icon_key, accent, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [slug || 'service', title, short_description, full_description || short_description, JSON.stringify(features), icon_key, accent, sort_order]
    );
    const created = await queryOne('SELECT * FROM services WHERE id = ?', [result.insertId]);
    res.status(201).json(mapService(created));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/services/:id', requireAdmin, async (req, res) => {
  try {
    const { slug, title, short_description, full_description, features = [], icon_key = 'website', accent = 'blue', sort_order = 1 } = req.body;
    await executeSql(
      'UPDATE services SET slug=?, title=?, short_description=?, full_description=?, features_json=?, icon_key=?, accent=?, sort_order=? WHERE id=?',
      [slug, title, short_description, full_description, JSON.stringify(features), icon_key, accent, sort_order, req.params.id]
    );
    const updated = await queryOne('SELECT * FROM services WHERE id = ?', [req.params.id]);
    res.json(mapService(updated));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/services/:id', requireAdmin, async (req, res) => {
  await executeSql('DELETE FROM services WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// Admin Portfolio CRUD
app.post('/api/admin/portfolio', requireAdmin, async (req, res) => {
  try {
    const { title, category, demo_label = 'Demo Project', summary, architecture_notes = '', tech_stack = [], image_url = '', preview_type = 'webapp-ui', sort_order = 1 } = req.body;
    const result = await executeSql(
      'INSERT INTO portfolio_projects (title, category, demo_label, summary, architecture_notes, tech_stack_json, image_url, preview_type, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [title, category, demo_label, summary, architecture_notes, JSON.stringify(tech_stack), image_url, preview_type, sort_order]
    );
    const created = await queryOne('SELECT * FROM portfolio_projects WHERE id = ?', [result.insertId]);
    res.status(201).json(mapPortfolio(created));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/portfolio/:id', requireAdmin, async (req, res) => {
  try {
    const { title, category, demo_label, summary, architecture_notes, tech_stack = [], image_url = '', preview_type = 'webapp-ui', sort_order = 1 } = req.body;
    await executeSql(
      'UPDATE portfolio_projects SET title=?, category=?, demo_label=?, summary=?, architecture_notes=?, tech_stack_json=?, image_url=?, preview_type=?, sort_order=? WHERE id=?',
      [title, category, demo_label, summary, architecture_notes, JSON.stringify(tech_stack), image_url, preview_type, sort_order, req.params.id]
    );
    const updated = await queryOne('SELECT * FROM portfolio_projects WHERE id = ?', [req.params.id]);
    res.json(mapPortfolio(updated));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/portfolio/:id', requireAdmin, async (req, res) => {
  await executeSql('DELETE FROM portfolio_projects WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// Admin Testimonials CRUD
app.post('/api/admin/testimonials', requireAdmin, async (req, res) => {
  try {
    const { client_name, company_name, feedback, rating = 5, is_placeholder = false } = req.body;
    const result = await executeSql(
      'INSERT INTO testimonials (client_name, company_name, feedback, rating, is_placeholder) VALUES (?, ?, ?, ?, ?)',
      [client_name, company_name, feedback, rating, is_placeholder ? 1 : 0]
    );
    const created = await queryOne('SELECT * FROM testimonials WHERE id = ?', [result.insertId]);
    res.status(201).json(mapTestimonial(created));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/admin/testimonials/:id', requireAdmin, async (req, res) => {
  try {
    const { client_name, company_name, feedback, rating = 5, is_placeholder = false } = req.body;
    await executeSql(
      'UPDATE testimonials SET client_name=?, company_name=?, feedback=?, rating=?, is_placeholder=? WHERE id=?',
      [client_name, company_name, feedback, rating, is_placeholder ? 1 : 0, req.params.id]
    );
    const updated = await queryOne('SELECT * FROM testimonials WHERE id = ?', [req.params.id]);
    res.json(mapTestimonial(updated));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/admin/testimonials/:id', requireAdmin, async (req, res) => {
  await executeSql('DELETE FROM testimonials WHERE id = ?', [req.params.id]);
  res.json({ ok: true });
});

// Admin Contact & Career Enquiries
app.get('/api/admin/contacts', requireAdmin, async (_req, res) => {
  const rows = await queryAll('SELECT * FROM contact_inquiries ORDER BY id DESC');
  res.json(rows);
});

app.patch('/api/admin/contacts/:id', requireAdmin, async (req, res) => {
  await executeSql('UPDATE contact_inquiries SET status=? WHERE id=?', [req.body.status, req.params.id]);
  res.json({ ok: true });
});

app.delete('/api/admin/contacts/:id', requireAdmin, async (req, res) => {
  await executeSql('DELETE FROM contact_inquiries WHERE id=?', [req.params.id]);
  res.json({ ok: true });
});

app.get('/api/admin/careers', requireAdmin, async (_req, res) => {
  const rows = await queryAll('SELECT * FROM career_inquiries ORDER BY id DESC');
  res.json(rows);
});

app.patch('/api/admin/careers/:id', requireAdmin, async (req, res) => {
  await executeSql('UPDATE career_inquiries SET status=? WHERE id=?', [req.body.status, req.params.id]);
  res.json({ ok: true });
});

app.delete('/api/admin/careers/:id', requireAdmin, async (req, res) => {
  await executeSql('DELETE FROM career_inquiries WHERE id=?', [req.params.id]);
  res.json({ ok: true });
});

// Serve built production React bundle when present
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

initDatabase().then(() => {
  app.listen(PORT, '127.0.0.1', () => {
    console.log(`[API] Tenacious Techies server listening on http://127.0.0.1:${PORT}`);
  });
});
