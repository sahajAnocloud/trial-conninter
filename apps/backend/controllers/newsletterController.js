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

module.exports = { subscribe };
