// =====================================================
// PORTFOLIO API SERVER — MongoDB Atlas Backend
// =====================================================
// Run: node server.js
// Access portfolio: http://localhost:3000
// Access admin:     http://localhost:3000/admin.html
// =====================================================

require('dotenv').config();
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
const crypto   = require('crypto');
const path     = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
// Static files are handled by Vercel directly from /public


// ── MongoDB Connection ─────────────────────────────
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB Atlas'))
  .catch(err => {
    console.error('❌ MongoDB connection error:', err.message);
    console.error('   → Fix: update MONGODB_URI in your .env file');
    process.exit(1);
  });

// ── Schemas ───────────────────────────────────────
const heroSchema = new mongoose.Schema({ _id: { type: String, default: 'hero' } }, { strict: false });
const statSchema = new mongoose.Schema({}, { strict: false });
const educationSchema = new mongoose.Schema({ _id: { type: String, default: 'education' } }, { strict: false });
const skillSchema = new mongoose.Schema({ id: String }, { strict: false });
const experienceSchema = new mongoose.Schema({ id: String }, { strict: false });
const projectSchema = new mongoose.Schema({ id: String }, { strict: false });
const schoolProjectSchema = new mongoose.Schema({ id: String }, { strict: false });
const awardSchema = new mongoose.Schema({ id: String }, { strict: false });

const Hero = mongoose.model('Hero', heroSchema);
const Stat = mongoose.model('Stat', statSchema);
const Education = mongoose.model('Education', educationSchema);
const Skill = mongoose.model('Skill', skillSchema);
const Experience = mongoose.model('Experience', experienceSchema);
const Project = mongoose.model('Project', projectSchema);
const SchoolProject = mongoose.model('SchoolProject', schoolProjectSchema);
const Award = mongoose.model('Award', awardSchema);

// ── Auth Schema ────────────────────────────────────
const authSchema = new mongoose.Schema({
  _id:          { type: String, default: 'auth' },
  username:     { type: String, default: process.env.ADMIN_USERNAME || 'admin' },
  passwordHash: { type: String },
  sessions:     { type: [String], default: [] },
});

const Auth = mongoose.model('Auth', authSchema);

// ── Default Portfolio Data ─────────────────────────
// Shared with seed.js so both always load the same content.
const defaultData = require('../content/portfolio-data.js');

// ── Helpers ───────────────────────────────────────
function hashPassword(pass) {
  return crypto.createHash('sha256').update(pass).digest('hex');
}

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

// ── Seed DB on first run ──────────────────────────
async function seedIfEmpty() {
  const exist = await Hero.findById('hero');
  if (!exist) {
    await Promise.all([
      Hero.create({ ...defaultData.hero, _id: 'hero' }),
      Stat.insertMany(defaultData.stats),
      Education.create({ ...defaultData.education, _id: 'education' }),
      Skill.insertMany(defaultData.skills),
      Experience.insertMany(defaultData.experience),
      Project.insertMany(defaultData.projects),
      SchoolProject.insertMany(defaultData.schoolProjects),
      Award.insertMany(defaultData.awards)
    ]);
    console.log('📦 Default portfolio data seeded to MongoDB');
  }

  const authExist = await Auth.findById('auth');
  if (!authExist) {
    const defaultPass = process.env.ADMIN_PASSWORD || 'Thien@123';
    await Auth.create({
      _id: 'auth',
      username: process.env.ADMIN_USERNAME || 'admin',
      passwordHash: hashPassword(defaultPass),
      sessions: []
    });
    console.log('🔐 Admin auth record created');
  }
}

mongoose.connection.once('open', seedIfEmpty);

// ═══════════════════════════════════════════════════
// AUTH MIDDLEWARE
// ═══════════════════════════════════════════════════
async function requireAuth(req, res, next) {
  const token = req.headers['x-auth-token'];
  if (!token) return res.status(401).json({ error: 'Unauthorized' });

  const auth = await Auth.findById('auth');
  if (!auth || !auth.sessions.includes(token)) {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
  next();
}

// ═══════════════════════════════════════════════════
// ROUTES — AUTH
// ═══════════════════════════════════════════════════

// POST /api/auth/login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const auth = await Auth.findById('auth');
    if (!auth) return res.status(500).json({ error: 'Auth not initialized' });

    if (username !== auth.username || hashPassword(password) !== auth.passwordHash) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const token = generateToken();
    auth.sessions.push(token);
    // Keep at most 10 sessions
    if (auth.sessions.length > 10) auth.sessions = auth.sessions.slice(-10);
    await auth.save();

    res.json({ token });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/auth/logout
app.post('/api/auth/logout', requireAuth, async (req, res) => {
  try {
    const token = req.headers['x-auth-token'];
    const auth = await Auth.findById('auth');
    auth.sessions = auth.sessions.filter(s => s !== token);
    await auth.save();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// POST /api/auth/verify — check if token is still valid
app.post('/api/auth/verify', async (req, res) => {
  const token = req.headers['x-auth-token'];
  if (!token) return res.json({ valid: false });
  const auth = await Auth.findById('auth');
  res.json({ valid: !!(auth && auth.sessions.includes(token)) });
});

// POST /api/auth/change-password
app.post('/api/auth/change-password', requireAuth, async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const auth = await Auth.findById('auth');

    if (hashPassword(currentPassword) !== auth.passwordHash) {
      return res.status(400).json({ error: 'Current password is incorrect' });
    }
    if (!newPassword || newPassword.length < 6) {
      return res.status(400).json({ error: 'New password must be at least 6 chars' });
    }

    auth.passwordHash = hashPassword(newPassword);
    auth.sessions = []; // Invalidate all sessions on password change
    await auth.save();
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ═══════════════════════════════════════════════════
// ROUTES — PORTFOLIO DATA
// ═══════════════════════════════════════════════════

// GET /api/portfolio — read all data (public, no auth)
app.get('/api/portfolio', async (req, res) => {
  try {
    const [hero, stats, education, skills, experience, projects, schoolProjects, awards] = await Promise.all([
      Hero.findById('hero').lean(),
      Stat.find().lean(),
      Education.findById('education').lean(),
      Skill.find().lean(),
      Experience.find().lean(),
      Project.find().lean(),
      SchoolProject.find().lean(),
      Award.find().lean(),
    ]);

    if (!hero) {
      return res.json(defaultData);
    }

    const clean = Array.isArray(stats) ? (docs) => docs.map(d => { delete d._id; delete d.__v; return d; }) : () => [];
    
    let h = hero || {}; delete h._id; delete h.__v;
    let ed = education || {}; delete ed._id; delete ed.__v;

    res.json({
      hero: h,
      stats: clean(stats || []),
      education: ed,
      skills: clean(skills || []),
      experience: clean(experience || []),
      projects: clean(projects || []),
      schoolProjects: clean(schoolProjects || []),
      awards: clean(awards || [])
    });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── REST APIs cho từng mục (Admin only) ──

app.put('/api/hero', requireAuth, async (req, res) => {
  try {
    await Hero.findByIdAndUpdate('hero', req.body, { upsert: true });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/education', requireAuth, async (req, res) => {
  try {
    await Education.findByIdAndUpdate('education', req.body, { upsert: true });
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/stats', requireAuth, async (req, res) => {
  try {
    await Stat.deleteMany({});
    await Stat.insertMany(req.body);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/skills', requireAuth, async (req, res) => {
  try {
    await Skill.deleteMany({});
    await Skill.insertMany(req.body);
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// ── CRUD Helpers cho các danh sách có Modal ──
function createCrudRoutes(path, Model) {
  app.post(`/api/${path}`, requireAuth, async (req, res) => {
    try { await Model.create(req.body); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.put(`/api/${path}/:id`, requireAuth, async (req, res) => {
    try { await Model.findOneAndUpdate({ id: req.params.id }, req.body, { upsert: true }); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });
  app.delete(`/api/${path}/:id`, requireAuth, async (req, res) => {
    try { await Model.findOneAndDelete({ id: req.params.id }); res.json({ ok: true }); }
    catch (e) { res.status(500).json({ error: e.message }); }
  });
}

createCrudRoutes('projects', Project);
createCrudRoutes('experience', Experience);
createCrudRoutes('school-projects', SchoolProject);
createCrudRoutes('awards', Award);

// POST /api/portfolio/reset — reset to defaults (admin only)
app.post('/api/portfolio/reset', requireAuth, async (req, res) => {
  try {
    await Promise.all([
      Hero.deleteMany({}),
      Education.deleteMany({}),
      Stat.deleteMany({}),
      Skill.deleteMany({}),
      Experience.deleteMany({}),
      Project.deleteMany({}),
      SchoolProject.deleteMany({}),
      Award.deleteMany({})
    ]);

    await Promise.all([
      Hero.create({ ...defaultData.hero, _id: 'hero' }),
      Education.create({ ...defaultData.education, _id: 'education' }),
      Stat.insertMany(defaultData.stats),
      Skill.insertMany(defaultData.skills),
      Experience.insertMany(defaultData.experience),
      Project.insertMany(defaultData.projects),
      SchoolProject.insertMany(defaultData.schoolProjects),
      Award.insertMany(defaultData.awards)
    ]);

    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ── Vercel Serverless Export ───────────────────────
module.exports = app;

