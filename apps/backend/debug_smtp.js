require('dotenv').config();
const nodemailer = require('nodemailer');

console.log('--- SMTP DEBUG START ---');
console.log('User:', process.env.EMAIL_USER);
console.log('Pass:', '****'); // Hide for safety

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

transporter.verify(function (error, success) {
  if (error) {
    console.log('❌ SMTP Verify Error:', error.message);
    if (error.response) console.log('Response:', error.response);
  } else {
    console.log('✅ SMTP Server Connection Successful');
  }
  process.exit();
});
