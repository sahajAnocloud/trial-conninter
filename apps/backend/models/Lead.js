const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema({
  name:    { type: String, required: true, trim: true },
  email:   { type: String, required: true, trim: true, lowercase: true },
  phone:   { type: String, required: true, trim: true },
  company: { type: String, required: true, trim: true },
  message: { type: String, trim: true, default: '' },
  status:  { type: String, enum: ['new', 'contacted', 'converted', 'closed'], default: 'new' },
}, { timestamps: true });

module.exports = mongoose.model('Lead', leadSchema);
