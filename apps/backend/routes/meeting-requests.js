const express = require('express');
const router = express.Namespace ? express.Router() : express.Router();
const { createMeetingRequest } = require('../controllers/meetingController');

router.post('/', createMeetingRequest);

module.exports = router;
