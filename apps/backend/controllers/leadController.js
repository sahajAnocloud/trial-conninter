const Lead = require('../models/Lead');
const { sendContactNotification } = require('../utils/mailer');

// POST /api/leads
const createLead = async (req, res) => {
  try {
    const { name, email, phone, company, message } = req.body;
    
    const lead = await Lead.create({
      name,
      email,
      phone,
      company,
      message
    });

    res.status(201).json({
      success: true,
      message: 'Lead captured successfully',
      lead
    });

    // Notify Admin (Async)
    sendContactNotification({
      fullName: name,
      email,
      phone,
      company,
      message
    }).catch(err => console.error('Email notification failed:', err));
  } catch (error) {
    console.error('Lead error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// GET /api/leads (For Admin Dashboard)
const getAllLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.status(200).json(leads);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch leads' });
  }
};

module.exports = { createLead, getAllLeads };
