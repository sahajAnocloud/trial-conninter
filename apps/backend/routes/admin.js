const express = require('express');
const router = express.Router();
const { getAllBookings, getAllContacts, getAllUsers } = require('../controllers/adminController');
const protect = require('../middleware/auth');

// All admin routes require a valid JWT
router.use(protect);

router.get('/bookings', getAllBookings);
router.get('/contacts', getAllContacts);
router.get('/users', getAllUsers);

module.exports = router;
