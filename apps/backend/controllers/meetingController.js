const MeetingRequest = require('../models/MeetingRequest');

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
  } catch (error) {
    console.error('Meeting request error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

module.exports = { createMeetingRequest };
