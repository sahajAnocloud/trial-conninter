const express = require('express');
const router = express.Namespace ? express.Router() : express.Router();
const { createMeetingRequest, getAllMeetings } = require('../controllers/meetingController');

router.post('/', createMeetingRequest);
router.get('/', getAllMeetings);

module.exports = router;
