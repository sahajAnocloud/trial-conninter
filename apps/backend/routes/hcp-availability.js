const express = require('express');
const router = express.Namespace ? express.Router() : express.Router();
const { addAvailability, getAvailability } = require('../controllers/hcpController');

router.post('/', addAvailability);
router.get('/', getAvailability);

module.exports = router;
