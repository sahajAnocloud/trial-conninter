const Lead = require('../models/Lead');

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
  } catch (error) {
    console.error('Lead error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

module.exports = { createLead };
