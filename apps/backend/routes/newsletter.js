const express = require('express');
const router = express.Namespace ? express.Router() : express.Router();
const { subscribe } = require('../controllers/newsletterController');

router.post('/', subscribe);

module.exports = router;
