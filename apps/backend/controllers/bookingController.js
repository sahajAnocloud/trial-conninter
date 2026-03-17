const { body } = require('express-validator');
const Booking = require('../models/Booking');
const { sendBookingConfirmation } = require('../utils/mailer');

const bookingValidation = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('phone').trim().notEmpty().withMessage('Phone is required')
    .matches(/^[0-9+\-\s]{7,15}$/).withMessage('Enter a valid phone number'),
  body('email').optional().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('visitType').trim().notEmpty().withMessage('Visit type is required')
    .isIn(['In-Person', 'Online', 'Home Visit'])
    .withMessage('Visit type must be: In-Person, Online, or Home Visit'),
  body('date').notEmpty().withMessage('Date is required')
    .isISO8601().withMessage('Date must be in YYYY-MM-DD format')
    .custom((value) => {
      if (new Date(value) < new Date()) throw new Error('Appointment date cannot be in the past');
      return true;
    }),
  body('department').trim().notEmpty().withMessage('Department is required'),
];

// POST /api/booking
const createBooking = async (req, res) => {
  try {
    const { fullName, phone, email, visitType, date, department } = req.body;

    const booking = await Booking.create({ fullName, phone, email, visitType, date, department });

    // Send emails (non-blocking)
    sendBookingConfirmation(booking).catch((err) =>
      console.error('Booking email failed:', err.message)
    );

    return res.status(201).json({
      success: true,
      message: 'Booking confirmed! A confirmation email has been sent.',
      booking: {
        id: booking._id,
        fullName: booking.fullName,
        department: booking.department,
        visitType: booking.visitType,
        date: booking.date,
      },
    });
  } catch (error) {
    console.error('Booking error:', error);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// GET /api/booking (For Admin Dashboard)
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.status(200).json(bookings);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch bookings' });
  }
};

module.exports = { createBooking, bookingValidation, getAllBookings };
