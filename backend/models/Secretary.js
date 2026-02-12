const mongoose = require('mongoose');
const Schema = new mongoose.Schema({
  nom: { type: String, default: '' },
  login: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, default: 'secretary' }
});
module.exports = mongoose.model('Secretary', Schema);
