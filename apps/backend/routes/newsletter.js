const express = require('express');
const router = express.Namespace ? express.Router() : express.Router();
const { subscribe, getAllSubscriptions } = require('../controllers/newsletterController');

router.post('/', subscribe);
router.get('/', getAllSubscriptions);

module.exports = router;
