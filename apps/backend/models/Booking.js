const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: [true, 'Full name is required'], trim: true },
    phone: { type: String, required: [true, 'Phone is required'], trim: true },
    email: { type: String, lowercase: true, trim: true, default: '' },
    visitType: {
      type: String,
      required: [true, 'Visit type is required'],
      enum: ['In-Person', 'Online', 'Home Visit'],
    },
    date: { type: Date, required: [true, 'Date is required'] },
    department: { type: String, required: [true, 'Department is required'], trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);
