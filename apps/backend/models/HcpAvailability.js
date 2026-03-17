const mongoose = require('mongoose');

const hcpAvailabilitySchema = new mongoose.Schema({
  hospital_id: { type: Number, required: true },
  department: { type: String, required: true, trim: true },
  hcp_name: { type: String, required: true, trim: true },
  available_date: { type: Date, required: true },
  available_time: { type: String, required: true },
}, { timestamps: true });

module.exports = mongoose.model('HcpAvailability', hcpAvailabilitySchema);
