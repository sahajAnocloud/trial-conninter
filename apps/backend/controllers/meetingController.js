const MeetingRequest = require('../models/MeetingRequest');
const { sendMeetingNotification } = require('../utils/mailer');

// POST /api/meeting-requests
const createMeetingRequest = async (req, res) => {
  try {
    const { user_name, user_email, user_phone, meeting_with, requested_date, requested_time, contact_method, notes } = req.body;
    
    const meetingRequest = await MeetingRequest.create({
      user_name,
      user_email,
      user_phone,
      meeting_with,
      requested_date,
      requested_time,
      contact_method,
      notes
    });

    res.status(201).json({
      success: true,
      message: 'Meeting request submitted successfully',
      meetingRequest
    });

    // Notify Admin (Async)
    sendMeetingNotification(meetingRequest).catch(err => console.error('Email notification failed:', err));
  } catch (error) {
    console.error('Meeting request error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// GET /api/meeting-requests (For Admin Dashboard)
const getAllMeetings = async (req, res) => {
  try {
    const meetings = await MeetingRequest.find().sort({ createdAt: -1 });
    res.status(200).json(meetings);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch meetings' });
  }
};

module.exports = { createMeetingRequest, getAllMeetings };
