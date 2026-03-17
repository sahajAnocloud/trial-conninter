const express = require('express');
const router = express.Router();
const { signup, login, signupValidation, loginValidation } = require('../controllers/authController');
const handleValidation = require('../middleware/handleValidation');

router.post('/signup', signupValidation, handleValidation, signup);
router.post('/login', loginValidation, handleValidation, login);

module.exports = router;
