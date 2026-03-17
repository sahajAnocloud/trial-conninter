const express = require('express');
const router = express.Router();
const { createContact, contactValidation } = require('../controllers/contactController');
const handleValidation = require('../middleware/handleValidation');

router.post('/', contactValidation, handleValidation, createContact);

module.exports = router;
