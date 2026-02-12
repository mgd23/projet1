const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Secretary = require('../models/Secretary');

router.post('/login', async (req, res) => {
  const { login, password } = req.body;
  if (!login || !password) return res.status(400).json({ msg: 'login/password required' });
  const user = await Secretary.findOne({ login });
  if (!user) return res.status(401).json({ msg: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(401).json({ msg: 'Invalid credentials' });
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'dev_secret', { expiresIn: '8h' });
  res.json({ token, user: { id: user._id, nom: user.nom, login: user.login, role: user.role } });
});

module.exports = router;
