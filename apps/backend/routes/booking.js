const express = require('express');
const router = express.Router();
const { createBooking, bookingValidation, getAllBookings } = require('../controllers/bookingController');
const handleValidation = require('../middleware/handleValidation');

router.post('/', bookingValidation, handleValidation, createBooking);
router.get('/', getAllBookings);

module.exports = router;
