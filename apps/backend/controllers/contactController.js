const { body } = require('express-validator');
const Contact = require('../models/Contact');
const { sendContactNotification } = require('../utils/mailer');

const contactValidation = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('phone').trim().notEmpty().withMessage('Phone is required')
    .matches(/^[0-9+\-\s]{7,15}$/).withMessage('Enter a valid phone number'),
  body('company').optional().trim(),
];

// POST /api/contact
const createContact = async (req, res) => {
  try {
    const { fullName, email, phone, company } = req.body;

    const contact = await Contact.create({ fullName, email, phone, company });

    // Admin notification (non-blocking)
    sendContactNotification(contact).catch((err) =>
      console.error('Contact email failed:', err.message)
    );

    // Generate WhatsApp link
    const phone_number = process.env.WHATSAPP_NUMBER;
    const message = encodeURIComponent(
      `Hi Conninter Healthcare! My name is ${fullName}. I'd like to get in touch. Email: ${email}, Phone: ${phone}${company ? `, Company: ${company}` : ''}.`
    );
    const whatsappLink = `https://wa.me/${phone_number}?text=${message}`;

    return res.status(201).json({
      success: true,
      message: 'Your message has been received. We will contact you shortly!',
      whatsappLink,
      contact: { id: contact._id, fullName: contact.fullName, email: contact.email },
    });
  } catch (error) {
    console.error('Contact error:', error);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
};

module.exports = { createContact, contactValidation };
