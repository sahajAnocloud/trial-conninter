const HcpAvailability = require('../models/HcpAvailability');
const { sendHcpNotification } = require('../utils/mailer');

// POST /api/hcp-availability
const addAvailability = async (req, res) => {
  try {
    const { hospital_id, department, hcp_name, available_date, available_time } = req.body;
    
    const availability = await HcpAvailability.create({
      hospital_id,
      department,
      hcp_name,
      available_date,
      available_time
    });

    res.status(201).json({
      success: true,
      message: 'HCP availability added successfully',
      availability
    });

    // Notify Admin (Async)
    sendHcpNotification(availability).catch(err => console.error('Email notification failed:', err));
  } catch (error) {
    console.error('HCP Availability error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// GET /api/hcp-availability
const getAvailability = async (req, res) => {
  try {
    const availabilities = await HcpAvailability.find().sort({ available_date: 1, available_time: 1 });
    res.status(200).json(availabilities);
  } catch (error) {
    console.error('HCP Availability fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

module.exports = { addAvailability, getAvailability };
