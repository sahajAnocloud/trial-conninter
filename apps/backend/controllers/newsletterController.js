const NewsletterSubscription = require('../models/NewsletterSubscription');

// POST /api/newsletter
const subscribe = async (req, res) => {
  try {
    const { email } = req.body;
    
    // Use findOneAndUpdate with upsert to avoid duplicate email errors
    const subscription = await NewsletterSubscription.findOneAndUpdate(
      { email: email.toLowerCase() },
      { status: 'active' },
      { upsert: true, new: true }
    );

    res.status(201).json({
      success: true,
      message: 'Subscribed successfully',
      subscription
    });
  } catch (error) {
    console.error('Newsletter error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

// GET /api/newsletter (For Admin Dashboard)
const getAllSubscriptions = async (req, res) => {
  try {
    const subscriptions = await NewsletterSubscription.find().sort({ createdAt: -1 });
    res.status(200).json(subscriptions);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to fetch subscriptions' });
  }
};

module.exports = { subscribe, getAllSubscriptions };
