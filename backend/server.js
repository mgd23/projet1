require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const Secretary = require('./models/Secretary');

const authRouter = require('./routes/auth');
const rvsRouter = require('./routes/rvs');

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRouter);
app.use('/api/rvs', rvsRouter);

const PORT = process.env.PORT || 3000;

// Start DB (try real MongoDB, fallback to in-memory for dev)
(async function start() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rendezvous');
    console.log('Connected to MongoDB');
  } catch (err) {
    console.warn('Cannot connect to MongoDB, starting in-memory MongoDB. Error:', err && err.message);
    const { MongoMemoryServer } = require('mongodb-memory-server');
    const mms = await MongoMemoryServer.create();
    const uri = mms.getUri();
    await mongoose.connect(uri);
    console.log('Connected to in-memory MongoDB');
  }

  // Seed secrétaire
  const login = 'secretaire';
  const pwd = 'Marseille#10';
  const exists = await Secretary.findOne({ login });
  if (!exists) {
    const salt = await bcrypt.genSalt(10);
    const hash = await bcrypt.hash(pwd, salt);
    await Secretary.create({ nom: 'Secrétaire principale', login, password: hash, role: 'secretary' });
    console.log('Compte secrétaire créé:', login);
  }

  app.listen(PORT, () => console.log('Server started on port', PORT));
})();
