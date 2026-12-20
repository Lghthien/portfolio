require('dotenv').config();
const mongoose = require('mongoose');

if (!process.env.MONGODB_URI) {
  console.error('❌ MONGODB_URI is missing in .env file!');
  process.exit(1);
}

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

// ── Default Portfolio Data ─────────────────────────
// Shared with api/index.js (first-run seed and admin reset).
const defaultData = require('./content/portfolio-data.js');

async function runSeed() {
  try {
    console.log('⏳ Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas!');

    console.log('🗑  Clearing old collections...');
    await Promise.all([
      Hero.deleteMany({}),
      Education.deleteMany({}),
      Stat.deleteMany({}),
      Skill.deleteMany({}),
      Experience.deleteMany({}),
      Project.deleteMany({}),
      SchoolProject.deleteMany({}),
      Award.deleteMany({}),
      mongoose.connection.collection('portfolios').drop().catch(() => {})
    ]);

    console.log('📦 Seeding portfolio database with new CMS tables...');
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

    console.log('✅ All collections successfully seeded to MongoDB!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error seeding data:', err.message);
    process.exit(1);
  }
}

runSeed();
