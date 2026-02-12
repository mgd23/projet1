const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const RV = require('../models/RV');

router.use(auth);

router.post('/', async (req, res) => {
  if (req.user.role !== 'secretary') return res.status(403).json({ msg: 'Forbidden' });
  const { patientName, doctorName, date, time, observation } = req.body;
  const rv = await RV.create({ patientName, doctorName, date, time, observation, createdBy: req.user.id });
  res.status(201).json(rv);
});

router.get('/', async (req, res) => {
  const list = await RV.find().sort({ date: 1, time: 1 });
  res.json(list);
});

router.get('/:id', async (req, res) => {
  const item = await RV.findById(req.params.id);
  if (!item) return res.status(404).json({ msg: 'Not found' });
  res.json(item);
});

router.put('/:id', async (req, res) => {
  if (req.user.role !== 'secretary') return res.status(403).json({ msg: 'Forbidden' });
  const updated = await RV.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

router.delete('/:id', async (req, res) => {
  if (req.user.role !== 'secretary') return res.status(403).json({ msg: 'Forbidden' });
  await RV.findByIdAndDelete(req.params.id);
  res.json({ msg: 'Deleted' });
});

module.exports = router;
