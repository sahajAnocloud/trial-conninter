const mongoose = require('mongoose');

const meetingRequestSchema = new mongoose.Schema({
  user_name: { type: String, required: true, trim: true },
  user_email: { type: String, required: true, trim: true, lowercase: true },
  user_phone: { type: String, required: true, trim: true },
  meeting_with: { type: String, required: true, trim: true },
  requested_date: { type: Date, required: true },
  requested_time: { type: String, required: true },
  contact_method: { type: String, enum: ['WhatsApp', 'Call', 'Video', 'Email'], default: 'WhatsApp' },
  notes: { type: String, trim: true },
  status: { type: String, enum: ['pending', 'confirmed', 'cancelled', 'completed'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('MeetingRequest', meetingRequestSchema);
