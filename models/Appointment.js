const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patientName: { type: String, required: true },
  doctorName: { type: String, required: true },
  date: { type: String, required: true },
  issue: { type: String, required: true },
  status: { type: String, default: 'Confirmed' }
});

module.exports = mongoose.model('Appointment', appointmentSchema);