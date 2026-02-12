const mongoose = require('mongoose');
const Schema = new mongoose.Schema({
  patientName: { type: String, required: true },
  doctorName: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  observation: { type: String, default: '' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Secretary' }
}, { timestamps: true });
module.exports = mongoose.model('RV', Schema);
