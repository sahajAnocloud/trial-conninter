const express = require('express');
const router = express.Router();
const { createBooking, bookingValidation } = require('../controllers/bookingController');
const handleValidation = require('../middleware/handleValidation');

router.post('/', bookingValidation, handleValidation, createBooking);

module.exports = router;
